
CREATE TABLE public.email_otp_codes (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email text NOT NULL,
  code_hash text NOT NULL,
  full_name text,
  attempts integer NOT NULL DEFAULT 0,
  expires_at timestamptz NOT NULL,
  consumed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_email_otp_codes_email ON public.email_otp_codes(email, created_at DESC);

GRANT ALL ON public.email_otp_codes TO service_role;

ALTER TABLE public.email_otp_codes ENABLE ROW LEVEL SECURITY;
-- No policies: only service_role (server) can access this table.
