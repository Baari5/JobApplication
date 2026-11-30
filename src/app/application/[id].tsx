import { useEffect, useMemo } from "react";
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Controller, useForm, type Control, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { applicationSchema } from "../../schemas/applicationSchema";
import { EMPTY_FORM, STATUSES, type ApplicationFormValues, type ApplicationStatus } from "../../types/application";
import { useApplications } from "../../context/ApplicationsContext";
import { palette, statusColors, styles } from "../../constants/styles";

type FormFieldName = FieldPath<ApplicationFormValues>;
const dateToday = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

export default function ApplicationFormScreen() {
  const { id: rawId } = useLocalSearchParams<{ id: string }>();
  const id = Array.isArray(rawId) ? rawId[0] : rawId;
  const editing = id !== "new";
  const { applications, ready, upsert, remove } = useApplications();
  const record = editing ? applications.find((app) => app.id === id) : undefined;
  const defaults = useMemo<ApplicationFormValues>(() => record ? {
    company: record.company, jobTitle: record.jobTitle, location: record.location, dateApplied: record.dateApplied,
    status: record.status, salaryMin: record.salaryMin, salaryMax: record.salaryMax,
    interviewDate: record.interviewDate, offerAmount: record.offerAmount, contactEmail: record.contactEmail, notes: record.notes,
  } : { ...EMPTY_FORM, dateApplied: dateToday() }, [record]);

  const { control, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema), defaultValues: defaults, mode: "onBlur", reValidateMode: "onChange",
  });
  useEffect(() => { if (record) Object.entries(defaults).forEach(([key, value]) => setValue(key as FormFieldName, value as never)); }, [record?.id]);
  const status = watch("status");

  const onSave = async (values: ApplicationFormValues) => {
    try { await upsert(values, editing ? id : undefined); router.back(); }
    catch (error) { Alert.alert("Could not save", error instanceof Error ? error.message : "Check your device storage and try again."); }
  };

  const onDelete = () => Alert.alert("Delete application?", "This cannot be undone.", [
    { text: "Cancel", style: "cancel" },
    { text: "Delete", style: "destructive", onPress: async () => { try { await remove(id); router.back(); } catch { Alert.alert("Could not delete", "Check your device storage and try again."); } } },
  ]);

  if (!ready) return <View style={[styles.screen, { alignItems: "center", justifyContent: "center" }]}><ActivityIndicator color={palette.green} /><Text style={{ color: palette.muted, marginTop: 12 }}>Loading application…</Text></View>;
  if (editing && !record) return <View style={[styles.screen, styles.content]}><Text style={styles.title}>Application not found</Text><Text style={styles.subtitle}>It may have been removed from this device.</Text><Pressable onPress={() => router.back()} style={[styles.button, { marginTop: 20 }]}><Text style={styles.buttonText}>Go back</Text></Pressable></View>;

  return <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === "ios" ? "padding" : "height"} keyboardVerticalOffset={Platform.OS === "ios" ? 88 : 0}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>{editing ? "Keep it up to date" : "Capture the opportunity"}</Text>
      <Text style={styles.title}>{editing ? "Edit application" : "New application"}</Text>
      <Text style={styles.subtitle}>Add the details you need to keep your search organized.</Text>

      <View style={[styles.card, { marginTop: 20, gap: 15 }]}>
        <Text style={styles.sectionTitle}>Role details</Text>
        <Field control={control} name="company" label="Company *" placeholder="e.g. Northstar Labs" errors={errors} autoCapitalize="words" />
        <Field control={control} name="jobTitle" label="Job title *" placeholder="e.g. Product Designer" errors={errors} autoCapitalize="words" />
        <Field control={control} name="location" label="Location *" placeholder="City or Remote" errors={errors} autoCapitalize="words" />
        <Field control={control} name="dateApplied" label="Date applied *" placeholder="YYYY-MM-DD" errors={errors} autoCapitalize="none" />

        <View>
          <Text style={styles.label}>Status *</Text>
          <Controller control={control} name="status" render={({ field }) => <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {STATUSES.map((item) => { const selected = field.value === item; const colors = statusColors[item]; return <Pressable key={item} accessibilityRole="radio" accessibilityState={{ selected }} onPress={() => {
              if (field.value === "Interview" && item !== "Interview") setValue("interviewDate", "", { shouldValidate: true });
              if (field.value === "Offer" && item !== "Offer") setValue("offerAmount", "", { shouldValidate: true });
              field.onChange(item);
            }} style={{ borderRadius: 22, paddingHorizontal: 14, paddingVertical: 10, borderWidth: 1, borderColor: selected ? colors.fg : palette.line, backgroundColor: selected ? colors.bg : palette.white }}><Text style={{ color: selected ? colors.fg : palette.muted, fontWeight: "700", fontSize: 13 }}>{item}</Text></Pressable>; })}
          </View>} />
          {errors.status?.message ? <Text accessibilityRole="alert" style={styles.error}>{errors.status.message}</Text> : null}
        </View>
      </View>

      <View style={[styles.card, { marginTop: 14, gap: 15 }]}>
        <Text style={styles.sectionTitle}>Compensation</Text>
        <View style={{ flexDirection: "row", gap: 11 }}>
          <View style={{ flex: 1 }}><Field control={control} name="salaryMin" label="Salary minimum" placeholder="Optional" errors={errors} keyboardType="number-pad" helper="Whole number, in your local currency" /></View>
          <View style={{ flex: 1 }}><Field control={control} name="salaryMax" label="Salary maximum" placeholder="Optional" errors={errors} keyboardType="number-pad" helper="Whole number, in your local currency" /></View>
        </View>
        {status === "Interview" ? <Field control={control} name="interviewDate" label="Interview date *" placeholder="YYYY-MM-DD" errors={errors} autoCapitalize="none" /> : null}
        {status === "Offer" ? <Field control={control} name="offerAmount" label="Offer amount *" placeholder="Whole number" errors={errors} keyboardType="number-pad" /> : null}
      </View>

      <View style={[styles.card, { marginTop: 14, gap: 15 }]}>
        <Text style={styles.sectionTitle}>More details</Text>
        <Field control={control} name="contactEmail" label="Contact email" placeholder="name@company.com" errors={errors} keyboardType="email-address" autoCapitalize="none" />
        <Field control={control} name="notes" label="Notes" placeholder="Anything you want to remember…" errors={errors} multiline helper={`${watch("notes")?.length ?? 0}/500 characters`} />
      </View>

      <View style={{ gap: 10, marginTop: 16 }}>
        <Pressable accessibilityRole="button" disabled={isSubmitting} onPress={() => { void handleSubmit(onSave)(); }} style={[styles.button, isSubmitting && { opacity: 0.65 }]}><Text style={styles.buttonText}>{isSubmitting ? "Saving…" : editing ? "Save changes" : "Save application"}</Text></Pressable>
        {editing ? <Pressable accessibilityRole="button" onPress={onDelete} style={styles.dangerButton}><Text style={styles.dangerText}>Delete application</Text></Pressable> : null}
      </View>
      <Text style={{ color: palette.muted, textAlign: "center", fontSize: 12, marginTop: 15 }}>Fields marked * are required.</Text>
    </ScrollView>
  </KeyboardAvoidingView>;
}

type FieldProps = {
  control: Control<ApplicationFormValues>;
  name: FormFieldName;
  label: string;
  placeholder?: string;
  errors: Record<string, any>;
  helper?: string;
  multiline?: boolean;
  keyboardType?: "default" | "email-address" | "number-pad";
  autoCapitalize?: "none" | "sentences" | "words";
};

function Field({ control, name, label, placeholder, errors, helper, multiline, keyboardType, autoCapitalize }: FieldProps) {
  const message = errors[name]?.message as string | undefined;
  return <View>
    <Text style={styles.label}>{label}</Text>
    <Controller control={control} name={name} render={({ field }) => <TextInput
      accessibilityLabel={label}
      accessibilityHint={helper}
      value={field.value as string}
      onChangeText={field.onChange}
      onBlur={field.onBlur}
      placeholder={placeholder}
      placeholderTextColor="#9aa59f"
      keyboardType={keyboardType ?? "default"}
      autoCapitalize={autoCapitalize ?? "sentences"}
      autoCorrect={name === "notes"}
      multiline={multiline}
      textAlignVertical={multiline ? "top" : "center"}
      maxLength={name === "notes" ? 600 : undefined}
      style={[styles.input, message && styles.inputError, multiline && { minHeight: 112, paddingTop: 13 }]}
    />} />
    {message ? <Text accessibilityRole="alert" style={styles.error}>{message}</Text> : helper ? <Text style={{ color: palette.muted, fontSize: 11, marginTop: 5 }}>{helper}</Text> : null}
  </View>;
}
