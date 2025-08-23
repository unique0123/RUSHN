// src/navigation/AppNavigator.tsx
import React from "react";
import { NavigationContainer } from "@react-navigation/native";

import Appstack from "./Appstack";


export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Appstack />
    </NavigationContainer>
  );
}