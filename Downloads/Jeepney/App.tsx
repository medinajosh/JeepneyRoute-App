import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import SplashScreen from "./screen/SplashScreen";
import BottomTabs from "./navigation/BottomTabs";

import HomeScreen from "./screen/HomeScreen";
import LocationScreen from "./justforyou/LocationScreen";
import JeepneyCodesScreen from "./justforyou/JeepneyCodesScreen";


import LocationDetails from "./location/LocationDetails";

import Feedback from "./feedback/Feedback";


import JeepneyCodeDetails from "./jeepneycode/JeepneyCodeDetails";

const Stack = createStackNavigator();

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Auto-hide splash after 2 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: true }}>
        {/* Bottom Tabs as main entry point */}
        <Stack.Screen
          name="Main"
          component={BottomTabs}
          options={{ headerShown: false }}
        />

        {/* Screens accessible from Home */}
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Location" component={LocationScreen} />
        <Stack.Screen name="JeepneyCodes" component={JeepneyCodesScreen} options={{ title: "Jeepney Codes" }}/>

        {/* LOCATION PAGE */}
        <Stack.Screen name="LocationDetails" component={LocationDetails} options={{ title: "Location Details" }}/>


        {/* JEEPNEY CODE PAGE */}
        <Stack.Screen name="JeepneyCodeDetails" component={JeepneyCodeDetails} options={{ title: "Jeepney Code Details" }}/>


        {/* FEEDBACK CODE PAGE */}
        <Stack.Screen name="Feedback" component={Feedback} options={{ title: "Feedback" }}/>



      </Stack.Navigator>
    </NavigationContainer>
  );
}
