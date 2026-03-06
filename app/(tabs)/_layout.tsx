import { Ionicons, MaterialIcons } from "@expo/vector-icons"
import { Tabs } from "expo-router"

export default function TabLayout(){
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "blue"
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
        name="SegundoTabComponent" 
        options={{
          title: "Apple",
          tabBarIcon: ({ color }) => <Ionicons name="logo-apple" size={24} color={color} />
        }}
      />
    </Tabs>
  )
}