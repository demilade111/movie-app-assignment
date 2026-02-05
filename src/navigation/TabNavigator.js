import React from "react";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { useNavigation } from "@react-navigation/native";
import { MoviesTab } from "../screens/MoviesTab";
import { TvTab } from "../screens/TvTab";
import { SearchTab } from "../screens/SearchTab";
import { theme } from "../config/theme";

const Tab = createMaterialTopTabNavigator();

export function TabNavigator() {
  const navigation = useNavigation();

  const goToShow = (id, mediaType) => {
    navigation.navigate("Show", { id, mediaType });
  };

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: "600",
          textTransform: "capitalize",
        },
        tabBarItemStyle: { width: "auto" },
        tabBarStyle: {
          backgroundColor: theme.colors.white,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.border,
        },
        tabBarIndicatorStyle: {
          backgroundColor: theme.colors.header,
          height: 3,
        },
        tabBarActiveTintColor: theme.colors.header,
        tabBarInactiveTintColor: theme.colors.textSecondary,
      }}
    >
      <Tab.Screen name="Movies" options={{ tabBarLabel: "Movies" }}>
        {() => <MoviesTab onMoreDetails={goToShow} />}
      </Tab.Screen>
      <Tab.Screen name="Search" options={{ tabBarLabel: "Search Results" }}>
        {() => <SearchTab onMoreDetails={goToShow} />}
      </Tab.Screen>
      <Tab.Screen name="TV" options={{ tabBarLabel: "TV Shows" }}>
        {() => <TvTab onMoreDetails={goToShow} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
