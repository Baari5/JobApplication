import { Text, View } from "react-native";
import type { ApplicationStatus } from "../types/application";
import { statusColors } from "../constants/styles";

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  const colors = statusColors[status];
  return <View style={{ alignSelf: "flex-start", backgroundColor: colors.bg, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 }}>
    <Text style={{ color: colors.fg, fontSize: 12, fontWeight: "800" }}>{status}</Text>
  </View>;
}
