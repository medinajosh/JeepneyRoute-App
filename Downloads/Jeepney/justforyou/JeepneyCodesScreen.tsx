import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { supabase } from "../config/supabase"; // ✅ Supabase client

export default function JeepneyCodeScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [jeepneys, setJeepneys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigation = useNavigation();

  // ✅ Fetch jeepneys from Supabase
  useEffect(() => {
    fetchJeepneys();
  }, []);

  const fetchJeepneys = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("routes") // 👈 correct table
      .select("id, number, origin, destination, description");

    if (error) {
      setError("Failed to fetch jeepney codes");
      console.error(error);
    } else {
      const formatted = data.map((item) => ({
        id: item.id,
        code: item.number, // jeepney code = "number"
        route: `${item.origin} → ${item.destination}`,
        fare: item.description || "₱15", // fallback if no description
        travel: "N/A", // placeholder until you add a travel_time column
      }));
      setJeepneys(formatted);
      setError(null);
    }
    setLoading(false);
  };

  // ✅ Filter
  const filteredJeepneys = jeepneys.filter(
    (jeep) =>
      jeep.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      jeep.route.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#2C74B3" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.loaderContainer}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.header}>Cebu Jeepney Codes</Text>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={22} color="#666" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search jeepney code or route..."
          placeholderTextColor="#aaa"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Jeepney List */}
      <FlatList
        keyboardShouldPersistTaps="handled"
        data={filteredJeepneys}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.jeepneyCard}
            onPress={() => {
              navigation.navigate("JeepneyCodeDetails", { id: item.id }); // 👈 opens details
            }}
          >
            <Ionicons
              name="bus-outline"
              size={22}
              color="#2C74B3"
              style={{ marginRight: 10, marginTop: 3 }}
            />
            <View>
              <Text style={styles.jeepneyCode}>{item.code}</Text>
              <Text style={styles.jeepneyRoute}>{item.route}</Text>
             
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.noResult}>No jeepney routes found</Text>
        }
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

// ✅ Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    paddingTop: 50,
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2C74B3",
    textAlign: "center",
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 15,
    paddingHorizontal: 15,
    marginHorizontal: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 4,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 12,
    marginLeft: 10,
    color: "#333",
  },
  jeepneyCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 15,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },
  jeepneyCode: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2C74B3",
  },
  jeepneyRoute: {
    fontSize: 15,
    color: "#333",
    marginVertical: 3,
  },
  jeepneyDetails: {
    fontSize: 13,
    color: "#666",
  },
  noResult: {
    textAlign: "center",
    fontSize: 14,
    color: "#999",
    marginTop: 20,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    color: "red",
    fontSize: 16,
  },
});
