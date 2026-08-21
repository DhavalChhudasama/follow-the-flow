import { createServerFn } from "@tanstack/react-start";
import { createHash } from "crypto";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const OTP_TTL_MINUTES = 10;
const MAX_ATTEMPTS = 5;

function hashCode(email: string, code: string) {
  return createHash("sha256").update(`${email.toLowerCase()}:${code}`).digest("hex");
}

function genCode() {
  // 6-digit, zero-padded
  return Math.floor(Math.random() * 1_000_000).toString().padStart(6, "0");
}

function renderEmailHtml(code: string) {
  return `<!doctype html>
<html><body style="margin:0;padding:0;background:#ffffff;font-family:Arial,sans-serif;color:#1a1033">
  <div style="max-width:480px;margin:40px auto;padding:32px;border-radius:24px;background:#f6f1ff">
    <h1 style="margin:0 0 12px;font-size:22px;color:#3a1f7a">Verify your email</h1>
    <p style="margin:0 0 24px;font-size:14px;color:#55575d;line-height:1.5">
      Use the code below to finish signing in to Antigravity. It expires in ${OTP_TTL_MINUTES} minutes.
    </p>
    <div style="font-size:34px;font-weight:700;letter-spacing:10px;text-align:center;padding:18px;background:#ffffff;border-radius:14px;color:#3a1f7a">
      ${code}
    </div>
    <p style="margin:24px 0 0;font-size:12px;color:#999">If you didn't request this code, you can safely ignore this email.</p>
  </div>
</body></html>`;
}

async function sendViaResend(to: string, code: string) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not configured");

  // RESEND_FROM may be a full address ("Antigravity <otp@domain.com>"),
  // a bare address ("otp@domain.com"), or just a verified domain ("domain.com").
  const raw = (process.env.RESEND_FROM || "").trim();
  let from = "Antigravity <onboarding@resend.dev>";
  if (raw) {
    if (raw.includes("<") && raw.includes(">")) from = raw;
    else if (raw.includes("@")) from = `Antigravity <${raw}>`;
    else from = `Antigravity <otp@${raw.replace(/^https?:\/\//, "").replace(/\/$/, "")}>`;
  }


  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `Your Antigravity verification code: ${code}`,
      html: renderEmailHtml(code),
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error(`Resend send failed [${res.status}] from="${from}": ${text}`);

    let providerMessage = text;
    try {
      const parsed = JSON.parse(text) as { message?: string };
      if (parsed?.message) providerMessage = parsed.message;
    } catch {
      // keep raw text
    }

    if (res.status === 403 && text.includes("testing emails")) {
      throw new Error(
        "Email sending is still in test mode: codes can only be delivered to the Resend account owner's address. Verify a domain at resend.com/domains and set RESEND_FROM to an address on that domain.",
      );
    }
    if (res.status === 422) {
      throw new Error(
        `Resend rejected the sender address "${from}": ${providerMessage} Set RESEND_FROM to a plain address on your verified domain, e.g. Antigravity <otp@yourdomain.com>.`,
      );
    }
    throw new Error(`Could not send the verification email (${res.status}): ${providerMessage}`);
  }
}


export const sendEmailOtp = createServerFn({ method: "POST" })
  .inputValidator((input) =>
    z
      .object({
        email: z.string().email().max(254),
        fullName: z.string().min(1).max(120).optional(),
        password: z.string().min(6).max(128).optional(),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const email = data.email.trim().toLowerCase();

    // Rate-limit: max 3 codes per email per 10 minutes
    const since = new Date(Date.now() - 10 * 60_000).toISOString();
    const { count } = await supabaseAdmin
      .from("email_otp_codes")
      .select("id", { count: "exact", head: true })
      .eq("email", email)
      .gte("created_at", since);
    if ((count ?? 0) >= 3) {
      throw new Error("Too many codes requested. Please wait a few minutes and try again.");
    }

    const code = genCode();
    const expiresAt = new Date(Date.now() + OTP_TTL_MINUTES * 60_000).toISOString();

    const { error: insertErr } = await supabaseAdmin.from("email_otp_codes").insert({
      email,
      code_hash: hashCode(email, code),
      full_name: data.fullName ?? null,
      password_hash: data.password ?? null,
      expires_at: expiresAt,
    });
    if (insertErr) throw new Error(insertErr.message);

    await sendViaResend(email, code);
    return { ok: true };
  });

export const verifyEmailOtp = createServerFn({ method: "POST" })
  .inputValidator((input) =>
    z
      .object({
        email: z.string().email().max(254),
        code: z.string().regex(/^\d{6}$/),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const email = data.email.trim().toLowerCase();
    const expectedHash = hashCode(email, data.code);

    // Get latest unconsumed code for this email
    const { data: rows, error: selErr } = await supabaseAdmin
      .from("email_otp_codes")
      .select("id, code_hash, expires_at, attempts, consumed_at, full_name, password_hash")
      .eq("email", email)
      .is("consumed_at", null)
      .order("created_at", { ascending: false })
      .limit(1);
    if (selErr) throw new Error(selErr.message);

    const row = rows?.[0];
    if (!row) throw new Error("No active code found. Please request a new one.");
    if (new Date(row.expires_at).getTime() < Date.now()) {
      throw new Error("This code has expired. Please request a new one.");
    }
    if (row.attempts >= MAX_ATTEMPTS) {
      throw new Error("Too many attempts. Please request a new code.");
    }

    if (row.code_hash !== expectedHash) {
      await supabaseAdmin
        .from("email_otp_codes")
        .update({ attempts: row.attempts + 1 })
        .eq("id", row.id);
      throw new Error("Invalid code. Please try again.");
    }

    // Mark consumed
    await supabaseAdmin
      .from("email_otp_codes")
      .update({ consumed_at: new Date().toISOString(), password_hash: null })
      .eq("id", row.id);

    // Ensure user exists; create if not
    const { data: existing } = await supabaseAdmin.auth.admin.listUsers();
    let userId = existing?.users.find((u) => u.email?.toLowerCase() === email)?.id;
    if (!userId) {
      const { data: created, error: createErr } = await supabaseAdmin.auth.admin.createUser({
        email,
        password: row.password_hash ?? undefined,
        email_confirm: true,
        user_metadata: row.full_name ? { full_name: row.full_name } : undefined,
      });
      if (createErr) throw new Error(createErr.message);
      userId = created.user?.id;
    } else {
      // Mark email confirmed and update password if provided
      await supabaseAdmin.auth.admin.updateUserById(userId, {
        email_confirm: true,
        ...(row.password_hash ? { password: row.password_hash } : {}),
      });
    }

    // Generate a magic link, return the hashed_token so the client can establish a session
    const { data: link, error: linkErr } = await supabaseAdmin.auth.admin.generateLink({
      type: "magiclink",
      email,
    });
    if (linkErr) throw new Error(linkErr.message);

    const tokenHash = link.properties?.hashed_token;
    if (!tokenHash) throw new Error("Could not mint session token.");

    return { tokenHash };
  });
