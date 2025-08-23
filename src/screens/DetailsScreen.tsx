// src/screens/DetailsScreen.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/Router";

type Props = NativeStackScreenProps<RootStackParamList, "Details">;

export default function DetailsScreen
({ route }: Props) {
  const { itemId } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Details Screen</Text>
      <Text style={styles.text}>Item ID: {itemId}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 18 },
});