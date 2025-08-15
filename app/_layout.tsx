import { Stack } from "expo-router";

export default function RootLayout() {
  return (
  
  <Stack>
    <Stack.Screen name="index" options={{ headerShown: false }} />
    <Stack.Screen name="detail" options={{ headerShown: false }} />
    <Stack.Screen name="gesturebuilder" options={{ headerShown: false }} />
    <Stack.Screen name="instruction" options={{ headerShown: false }} />
    <Stack.Screen name="gesturesubmitted" options={{ headerShown: false }} />
</Stack>
  )}
