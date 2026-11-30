export const STATUSES = ["Applied", "Interview", "Offer", "Rejected"] as const;
export type ApplicationStatus = (typeof STATUSES)[number];

export type JobApplication = {
  id: string;
  company: string;
  jobTitle: string;
  location: string;
  dateApplied: string;
  status: ApplicationStatus;
  salaryMin: string;
  salaryMax: string;
  interviewDate: string;
  offerAmount: string;
  contactEmail: string;
  notes: string;
};

export type ApplicationFormValues = Omit<JobApplication, "id">;
export const EMPTY_FORM: ApplicationFormValues = {
  company: "", jobTitle: "", location: "", dateApplied: "", status: "Applied",
  salaryMin: "", salaryMax: "", interviewDate: "", offerAmount: "", contactEmail: "", notes: "",
};
