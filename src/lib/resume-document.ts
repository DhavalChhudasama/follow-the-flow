import { z } from "zod";

const experienceSchema = z.object({
  role: z.string().max(140),
  company: z.string().max(140),
  location: z.string().max(100),
  dates: z.string().max(100),
  bullets: z.array(z.string().max(320)).max(8),
});

const educationSchema = z.object({
  degree: z.string().max(160),
  institution: z.string().max(160),
  location: z.string().max(100),
  dates: z.string().max(100),
  details: z.array(z.string().max(320)).max(5),
});

const projectSchema = z.object({
  name: z.string().max(140),
  description: z.string().max(500),
  url: z.string().max(300),
});

const certificationSchema = z.object({
  name: z.string().max(160),
  issuer: z.string().max(160),
  date: z.string().max(100),
});

export const resumeDocumentSchema = z.object({
  headline: z.string().max(140),
  summary: z.string().max(900),
  skills: z.array(z.string().max(100)).max(24),
  experience: z.array(experienceSchema).max(12),
  education: z.array(educationSchema).max(8),
  projects: z.array(projectSchema).max(8),
  certifications: z.array(certificationSchema).max(10),
  languages: z.array(z.string().max(100)).max(12),
  layout: z.enum(["single-column", "two-column"]),
});

export type ResumeDocument = z.infer<typeof resumeDocumentSchema>;

export type ResumeProfileData = {
  fullName: string;
  photoUrl: string | null;
  email: string | null;
  phone: string | null;
  city: string | null;
  targetRole: string | null;
  targetIndustry: string | null;
  targetCountry: string | null;
  experienceYears: number | null;
  experienceLevel: string | null;
  englishProficiency: string | null;
  softSkills: string[];
  aiTools: string[];
  languages: string[];
  linkedinUrl: string | null;
  githubUrl: string | null;
  portfolioUrl: string | null;
  appStoreUrl: string | null;
};