import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#DC0A2D" },
        headerTintColor: "#fff",
      }}
    >
      <Stack.Screen name="index" options={{ title: "Pokemon Encyclopedia" }} />
      <Stack.Screen name="search" options={{ title: "Search" }} />
      <Stack.Screen name="type/[type]" options={{ title: "Pokemon List" }} />
      <Stack.Screen name="pokemon/[id]" options={{ title: "Details" }} />
    </Stack>
  );
}
