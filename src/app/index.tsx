import { useMemo, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { useApplications } from "../context/ApplicationsContext";
import { palette, styles, statusColors } from "../constants/styles";
import { STATUSES, type ApplicationStatus } from "../types/application";
import { StatusBadge } from "../components/StatusBadge";

type Filter = "All" | ApplicationStatus;
const FILTERS: Filter[] = ["All", ...STATUSES];

export default function HomeScreen() {
  const { applications, ready, storageError } = useApplications();
  const [filter, setFilter] = useState<Filter>("All");
  const sorted = useMemo(() => [...applications].sort((a, b) => b.dateApplied.localeCompare(a.dateApplied) || b.id.localeCompare(a.id)), [applications]);
  const visible = filter === "All" ? sorted : sorted.filter((item) => item.status === filter);
  const countFor = (status: ApplicationStatus) => applications.filter((item) => item.status === status).length;

  if (!ready) return <View style={[styles.screen, { alignItems: "center", justifyContent: "center" }]}><ActivityIndicator size="large" color={palette.green} /><Text style={{ color: palette.muted, marginTop: 12 }}>Loading your applications…</Text></View>;

  return <FlatList
    style={styles.screen}
    contentContainerStyle={styles.content}
    data={visible}
    keyExtractor={(item) => item.id}
    ListHeaderComponent={<>
      <View style={{ flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 20 }}>
        <View style={{ flex: 1 }}><Text style={styles.eyebrow}>Your next move</Text><Text style={styles.title}>Job tracker</Text><Text style={styles.subtitle}>A clear view of every opportunity you’re pursuing.</Text></View>
        <Pressable accessibilityRole="button" accessibilityLabel="Add an application" onPress={() => router.push("/application/new")} style={[styles.button, { marginTop: 24, paddingHorizontal: 15 }]}><Text style={styles.buttonText}>＋ Add job</Text></Pressable>
      </View>
      {storageError ? <Text accessibilityRole="alert" style={{ color: palette.red, marginBottom: 12 }}>Your last change could not be saved. Check device storage and try again.</Text> : null}
      <View style={styles.card}>
        <View style={{ flexDirection: "row", alignItems: "baseline", justifyContent: "space-between", marginBottom: 13 }}><Text style={styles.sectionTitle}>Application summary</Text><Text style={{ color: palette.muted, fontWeight: "700" }}>{applications.length} total</Text></View>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 9 }}>
          {STATUSES.map((status) => <View key={status} style={{ flexGrow: 1, minWidth: "44%", padding: 11, borderRadius: 12, backgroundColor: statusColors[status].bg }}><Text style={{ color: statusColors[status].fg, fontSize: 12, fontWeight: "700" }}>{status}</Text><Text style={{ color: palette.ink, fontSize: 21, fontWeight: "800", marginTop: 3 }}>{countFor(status)}</Text></View>)}
        </View>
      </View>
      <Text style={[styles.sectionTitle, { marginTop: 23, marginBottom: 10 }]}>Your applications</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingBottom: 14 }}>
        {FILTERS.map((item) => { const selected = filter === item; return <Pressable key={item} accessibilityRole="button" accessibilityState={{ selected }} onPress={() => setFilter(item)} style={{ paddingVertical: 9, paddingHorizontal: 14, borderRadius: 20, backgroundColor: selected ? palette.ink : palette.white, borderWidth: 1, borderColor: selected ? palette.ink : palette.line }}><Text style={{ color: selected ? palette.white : palette.muted, fontSize: 13, fontWeight: "700" }}>{item}{item === "All" ? ` · ${applications.length}` : ` · ${countFor(item)}`}</Text></Pressable>; })}
      </ScrollView>
    </>}
    renderItem={({ item }) => <Pressable accessibilityRole="button" accessibilityLabel={`Edit ${item.jobTitle} at ${item.company}`} onPress={() => router.push(`/application/${item.id}`)} style={[styles.card, { marginBottom: 10, padding: 16 }]}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}><View style={{ flex: 1 }}><Text style={{ color: palette.ink, fontSize: 17, fontWeight: "800" }}>{item.company}</Text><Text style={{ color: palette.muted, fontSize: 14, marginTop: 3 }}>{item.jobTitle}</Text></View><StatusBadge status={item.status} /></View>
      <View style={{ height: 1, backgroundColor: palette.line, marginVertical: 12 }} />
      <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 8 }}><Text numberOfLines={1} style={{ flex: 1, color: palette.muted, fontSize: 13 }}>⌖ {item.location}</Text><Text style={{ color: palette.muted, fontSize: 13 }}>Applied {item.dateApplied}</Text></View>
    </Pressable>}
    ListEmptyComponent={<View style={[styles.card, { alignItems: "center", paddingVertical: 30 }]}><Text style={{ fontSize: 28, marginBottom: 8 }}>{applications.length ? "⌕" : "✳"}</Text><Text style={{ color: palette.ink, fontSize: 16, fontWeight: "700", textAlign: "center" }}>{applications.length ? `No ${filter.toLowerCase()} applications` : "Your list starts here"}</Text><Text style={{ color: palette.muted, textAlign: "center", lineHeight: 21, marginTop: 6 }}>{applications.length ? "Choose another filter to see more opportunities." : "Add your first opportunity to keep every application in one place."}</Text>{applications.length === 0 ? <Pressable onPress={() => router.push("/application/new")} style={[styles.button, { marginTop: 16 }]}><Text style={styles.buttonText}>Add your first job</Text></Pressable> : null}</View>}
    ListFooterComponent={<Text style={{ color: palette.muted, textAlign: "center", fontSize: 12, marginTop: 8 }}>Saved on this device</Text>}
  />;
}
