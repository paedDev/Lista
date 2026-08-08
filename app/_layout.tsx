import { Stack } from "expo-router";
// Import global Css
import "../global.css";
export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen></Stack.Screen>
    </Stack>
  );
}
