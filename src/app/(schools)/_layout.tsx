import { Stack } from "expo-router";

export default function SchoolsLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="school-details" options={{ headerShown: false }} />
    </Stack>
  );
};