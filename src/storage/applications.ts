import AsyncStorage from "@react-native-async-storage/async-storage";
import type { JobApplication } from "../types/application";

const STORAGE_KEY = "job-application-tracker:v1";

export async function loadApplications(): Promise<JobApplication[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    return value.filter((item): item is JobApplication =>
      item !== null && typeof item === "object" && typeof item.id === "string" &&
      typeof item.company === "string" && typeof item.jobTitle === "string" &&
      typeof item.dateApplied === "string" && ["Applied", "Interview", "Offer", "Rejected"].includes(item.status),
    );
  } catch {
    return [];
  }
}

export async function saveApplications(applications: JobApplication[]) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
}
