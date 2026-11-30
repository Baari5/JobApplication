import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { loadApplications, saveApplications } from "../storage/applications";
import type { ApplicationFormValues, JobApplication } from "../types/application";

type ApplicationsContextValue = {
  applications: JobApplication[];
  ready: boolean;
  storageError: boolean;
  upsert: (values: ApplicationFormValues, id?: string) => Promise<void>;
  remove: (id: string) => Promise<void>;
};
const ApplicationsContext = createContext<ApplicationsContextValue | null>(null);

export function ApplicationsProvider({ children }: React.PropsWithChildren) {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    let active = true;
    loadApplications().then((items) => { if (active) setApplications(items); })
      .catch(() => { if (active) setStorageError(true); })
      .finally(() => { if (active) setReady(true); });
    return () => { active = false; };
  }, []);

  const persist = useCallback(async (next: JobApplication[]) => {
    try { await saveApplications(next); setApplications(next); setStorageError(false); }
    catch { setStorageError(true); throw new Error("Could not save your changes on this device."); }
  }, []);

  const upsert = useCallback(async (values: ApplicationFormValues, id?: string) => {
    const existing = id ? applications.find((item) => item.id === id) : undefined;
    const record: JobApplication = { ...values, id: existing?.id ?? Date.now().toString() };
    const next = existing
      ? applications.map((item) => item.id === id ? record : item)
      : [record, ...applications];
    await persist(next);
  }, [applications, persist]);

  const remove = useCallback(async (id: string) => {
    await persist(applications.filter((item) => item.id !== id));
  }, [applications, persist]);

  const value = useMemo(() => ({ applications, ready, storageError, upsert, remove }), [applications, ready, storageError, upsert, remove]);
  return <ApplicationsContext.Provider value={value}>{children}</ApplicationsContext.Provider>;
}

export function useApplications() {
  const value = useContext(ApplicationsContext);
  if (!value) throw new Error("useApplications must be used inside ApplicationsProvider.");
  return value;
}
