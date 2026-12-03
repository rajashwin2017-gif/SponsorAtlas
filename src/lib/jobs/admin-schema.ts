import { z } from "zod";

export const JOB_CATEGORIES = [
  "teaching", "it", "office", "nurse", "carer", "chef", "hotel", "housekeeping",
  "farming", "construction", "trades", "maintenance", "factory", "warehouse", "driver",
] as const;

const str = (max: number) => z.string().trim().max(max);

export const jobInput = z.object({
  countryCode: z.string().trim().toUpperCase().regex(/^[A-Z]{2}$/, "Use a two-letter country code, e.g. UK"),
  title: str(200).min(1, "Job title is required"),
  employer: str(200).min(1, "Employer is required"),
  place: str(200).min(1, "Location is required"),
  routeLabel: str(200).min(1, "Visa route label is required"),
  pay: str(1000).min(1, "Salary is required (write \"Not stated\" if the advert doesn't say)"),
  requirements: str(2000).min(1, "Requirements are required"),
  source: str(200).min(1, "Source is required"),
  closesAt: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional()
    .or(z.literal(""))
    .transform((v) => (v ? new Date(`${v}T23:59:59Z`) : null)),
  label: z.enum(["s", "r", "u"]),
  noteHead: str(60).default("Visa:"),
  note: str(2000).min(1, "Add a short note explaining the sponsorship label"),
  applyUrl: z.string().trim().url("Enter the full advert link, starting https://").max(2000),
  publishedLabel: str(60).default(""),
  category: z.enum(JOB_CATEGORIES).optional().or(z.literal("")).transform((v) => v || null),
  overseas: str(200).optional().transform((v) => v || null),
  wording: str(1000).optional().transform((v) => v || null),
  inUkNote: str(1000).optional().transform((v) => v || null),
  active: z.boolean().default(true),
});

/** Label shown on the card for the closing date. */
export function closesLabelFor(d: Date | null): string {
  return d
    ? d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
    : "Not stated – recheck weekly";
}
