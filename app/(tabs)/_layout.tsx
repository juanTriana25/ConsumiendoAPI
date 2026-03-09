import { Tabs } from "expo-router";
import { Ionicons, Feather } from "@expo/vector-icons";


export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "purple",
      }}

    >
      <Tabs.Screen
        name="(inicio)"
        options={{
          title: "Inicio",
          tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />
        }}
      />

      <Tabs.Screen
        name="(searchHero)"
        options={{
          title: "Heroes",
          tabBarIcon: ({ color }) => <Feather name="search" size={24} color={color} />
        }}
      />

    </Tabs>

  )
}   