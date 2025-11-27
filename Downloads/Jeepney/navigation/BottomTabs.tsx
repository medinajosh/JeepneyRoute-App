import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons"; // ✅ Correct import

import HomeScreen from "../screen/HomeScreen";
import SettingsScreen from "../screen/SettingsScreen";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
  screenOptions={({ route }) => ({
    headerShown: false,
    tabBarShowLabel: true,
    tabBarActiveTintColor: "#43BBC0",
    tabBarInactiveTintColor: "gray",
    tabBarStyle: {
      backgroundColor: "#fff",
      borderTopLeftRadius: 15,
      borderTopRightRadius: 15,
      height: 100,         
      paddingBottom: 20,   
      paddingTop: 5,
    },
    tabBarIcon: ({ color }) => {
      let iconName = "ellipse";

      if (route.name === "Home") {
        iconName = "home-outline";
      } else if (route.name === "Settings") {
        iconName = "settings-outline";
      }

      return <Ionicons name={iconName} size={22} color={color} />;
    },
  })}
>
  <Tab.Screen name="Home" component={HomeScreen} />
  <Tab.Screen name="Settings" component={SettingsScreen} />
</Tab.Navigator>

  );
}
