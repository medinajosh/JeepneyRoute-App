import React from "react";
import { View, Text, StyleSheet, Switch, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native"; // for navigation

export default function SettingsScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>⚙️ Settings</Text>

     

  

    

      {/* Feedback */}
      <TouchableOpacity
        style={styles.option}
        onPress={() => navigation.navigate("Feedback")} // <-- navigate to Feedback page
      >
        <Text style={styles.optionText}>Feedback</Text>
      </TouchableOpacity>

      {/* Log Out */}
      <TouchableOpacity style={styles.option}>
        <Text style={[styles.optionText, { color: "red" }]}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#43BBC0",
  },
  option: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  optionText: {
    fontSize: 18,
    fontWeight: "500",
  },
});
