import { Slot, Stack } from "expo-router";
import { Text, useColorScheme, View } from "react-native";
import { colors } from "../constants/Colors";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  // const colorScheme = useColorScheme();

  return (
    <>
    <StatusBar style="auto" />
    <Stack
      screenOptions={{
        // headerShown: false,
        headerStyle: { backgroundColor: colors.base200 },
        headerTintColor: colors.primary,
      }}
      >
      <Stack.Screen
        name="index"
        options={{ title: "Home", headerShown: false }}
        />
      <Stack.Screen name="potato" options={{ title: "Potato" }} />
      <Stack.Screen name="tomato" options={{ title: "Tomato" }} />
    </Stack>
        </>
  );
}
