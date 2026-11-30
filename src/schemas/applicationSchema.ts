import { z } from "zod";

const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const isRealDate = (value: string) => {
  if (!datePattern.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return parsed.getUTCFullYear() === year && parsed.getUTCMonth() === month - 1 && parsed.getUTCDate() === day;
};
const dateField = (label: string) => z.string()
  .min(1, `${label} is required (YYYY-MM-DD).`)
  .regex(datePattern, `Enter ${label.toLowerCase()} as YYYY-MM-DD.`)
  .refine((value) => {
    return isRealDate(value);
  }, `Enter a real calendar date for ${label.toLowerCase()}.`);

const optionalDigits = (label: string) => z.string()
  .regex(/^\d*$/, `${label} must contain digits only; remove spaces, commas, and currency symbols.`);

export const applicationSchema = z.object({
  company: z.string().trim().min(1, "Enter the company name."),
  jobTitle: z.string().trim().min(1, "Enter the job title."),
  location: z.string().trim().min(1, "Enter a city or type Remote."),
  dateApplied: dateField("Date applied"),
  status: z.enum(["Applied", "Interview", "Offer", "Rejected"], { error: "Choose an application status." }),
  salaryMin: optionalDigits("Minimum salary"),
  salaryMax: optionalDigits("Maximum salary"),
  interviewDate: z.string().refine((value) => value === "" || isRealDate(value), "Enter a real interview date as YYYY-MM-DD."),
  offerAmount: optionalDigits("Offer amount"),
  contactEmail: z.string().refine((value) => value === "" || z.email().safeParse(value).success, "Enter a valid email address, or leave this field empty."),
  notes: z.string().max(500, "Keep notes to 500 characters or fewer."),
}).refine((data) => data.dateApplied <= todayString(), {
  message: "Date applied cannot be in the future.", path: ["dateApplied"],
}).refine((data) => !data.salaryMin || !data.salaryMax || Number(data.salaryMax) >= Number(data.salaryMin), {
  message: "Maximum salary must be at least the minimum salary.", path: ["salaryMax"],
}).refine((data) => data.status !== "Interview" || data.interviewDate.length > 0, {
  message: "Enter the interview date.", path: ["interviewDate"],
}).refine((data) => !data.interviewDate || data.interviewDate >= data.dateApplied, {
  message: "Interview date must be on or after the date applied.", path: ["interviewDate"],
}).refine((data) => data.status !== "Offer" || data.offerAmount.length > 0, {
  message: "Enter the offer amount as a whole number.", path: ["offerAmount"],
}).refine((data) => data.status === "Offer" || data.offerAmount.length === 0, {
  message: "Clear the offer amount unless the status is Offer.", path: ["offerAmount"],
});

export type ApplicationSchemaValues = z.infer<typeof applicationSchema>;

function todayString() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
