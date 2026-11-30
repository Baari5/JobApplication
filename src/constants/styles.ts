import { StyleSheet } from "react-native";

export const palette = {
  ink: "#17241f", muted: "#68756f", paper: "#f5f7f4", white: "#ffffff", line: "#e2e9e4",
  green: "#1c7a57", greenDark: "#145d42", paleGreen: "#e5f3ec", red: "#b84040", paleRed: "#fff0ee",
  amber: "#a86713", paleAmber: "#fff4dc", blue: "#3566a8", paleBlue: "#eaf1fc", gray: "#5c6670", paleGray: "#edf0f2",
};
export const statusColors = {
  Applied: { fg: palette.blue, bg: palette.paleBlue },
  Interview: { fg: palette.amber, bg: palette.paleAmber },
  Offer: { fg: palette.greenDark, bg: palette.paleGreen },
  Rejected: { fg: palette.gray, bg: palette.paleGray },
};

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: palette.paper },
  content: { width: "100%", maxWidth: 760, alignSelf: "center", paddingHorizontal: 20, paddingTop: 18, paddingBottom: 42 },
  eyebrow: { color: palette.green, fontSize: 12, fontWeight: "800", letterSpacing: 1.2, textTransform: "uppercase" },
  title: { color: palette.ink, fontSize: 30, fontWeight: "800", letterSpacing: -0.6, marginTop: 5 },
  subtitle: { color: palette.muted, fontSize: 15, lineHeight: 22, marginTop: 7 },
  card: { backgroundColor: palette.white, borderWidth: 1, borderColor: palette.line, borderRadius: 18, padding: 17 },
  sectionTitle: { color: palette.ink, fontSize: 17, fontWeight: "700", marginBottom: 12 },
  button: { backgroundColor: palette.green, minHeight: 48, borderRadius: 13, alignItems: "center", justifyContent: "center", paddingHorizontal: 18 },
  buttonText: { color: palette.white, fontSize: 15, fontWeight: "700" },
  secondaryButton: { backgroundColor: palette.white, borderColor: palette.line, borderWidth: 1, minHeight: 46, borderRadius: 13, alignItems: "center", justifyContent: "center", paddingHorizontal: 16 },
  secondaryText: { color: palette.ink, fontWeight: "700", fontSize: 14 },
  dangerButton: { backgroundColor: palette.paleRed, minHeight: 46, borderRadius: 13, alignItems: "center", justifyContent: "center", paddingHorizontal: 16 },
  dangerText: { color: palette.red, fontWeight: "700", fontSize: 14 },
  label: { color: palette.ink, fontSize: 14, fontWeight: "700", marginBottom: 7 },
  input: { minHeight: 48, borderRadius: 12, borderWidth: 1, borderColor: palette.line, backgroundColor: palette.white, paddingHorizontal: 13, color: palette.ink, fontSize: 15 },
  inputError: { borderColor: palette.red, backgroundColor: "#fffafa" },
  error: { color: palette.red, fontSize: 12, lineHeight: 17, marginTop: 5 },
});
