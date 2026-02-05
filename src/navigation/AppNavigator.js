import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { TabNavigator } from "./TabNavigator";
import { ShowScreen } from "../screens/ShowScreen";
import { theme } from "../config/theme";

const Stack = createNativeStackNavigator();

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: "#1a1a2e" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        <Stack.Screen
          name="MainTabs"
          component={TabNavigator}
          options={{
            title: "Movies App",
            headerStyle: { backgroundColor: theme.colors.header },
            headerTintColor: theme.colors.white,
            headerTitleAlign: "center", // Center title
            headerShadowVisible: false, // Clean look
            headerTitleStyle: { fontWeight: "700" },
          }}
        />
        <Stack.Screen
          name="Show"
          component={ShowScreen}
          options={{ title: "Details" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
