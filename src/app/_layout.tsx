import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ApplicationsProvider } from "../context/ApplicationsContext";
import { palette } from "../constants/styles";

export default function RootLayout() {
  return <ApplicationsProvider>
    <StatusBar style="dark" />
    <Stack screenOptions={{ headerStyle: { backgroundColor: palette.paper }, headerTintColor: palette.ink, headerTitleStyle: { fontWeight: "700" }, contentStyle: { backgroundColor: palette.paper }, headerShadowVisible: false }}>
      <Stack.Screen name="index" options={{ title: "Applications", headerShown: false }} />
      <Stack.Screen name="application/[id]" options={{ title: "Application", headerBackTitle: "Back" }} />
    </Stack>
  </ApplicationsProvider>;
}
