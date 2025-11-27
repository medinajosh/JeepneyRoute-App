import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { WebView } from "react-native-webview";
import { supabase } from "../config/supabase";
import { useRoute } from "@react-navigation/native";

export default function LocationDetails() {
  const route = useRoute();
  const { id } = route.params; // get id passed from LocationScreen

  const [location, setLocation] = useState(null); // single route
  const [loading, setLoading] = useState(true);
  const [selectedStop, setSelectedStop] = useState(null);

  // fetch single route from DB
  useEffect(() => {
    const fetchLocation = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("location")
        .select("id, number, stops")
        .eq("id", id)
        .single();
      if (error) {
        console.error("Error fetching location:", error.message);
      } else {
        setLocation(data);
      }
      setLoading(false);
    };
    fetchLocation();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#2C74B3" />
      </View>
    );
  }

  if (!location) {
    return (
      <View style={styles.loader}>
        <Text>No route found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Map area */}
      {selectedStop ? (
        <WebView
          originWhitelist={["*"]}
          source={{
            html: `<iframe
                    src="${selectedStop}"
                    width="100%"
                    height="100%"
                    style="border:0;"
                    allowfullscreen=""
                    loading="lazy">
                  </iframe>`,
          }}
          style={{ height: Dimensions.get("window").height * 0.6 }}
        />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>Select a stop to view map</Text>
        </View>
      )}

      {/* Stops list */}
      <View style={styles.bottomCard}>
        <Text style={styles.status}>Route {location.number} Stops</Text>
        <ScrollView style={{ maxHeight: 250 }}>
          {(location.stops || []).map((stop, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.subOption,
                selectedStop === stop.gmap_link && styles.subOptionSelected,
              ]}
              onPress={() => setSelectedStop(stop.gmap_link)}
            >
              <View style={styles.subOptionRow}>
                <Ionicons
                  name="location-outline"
                  size={20}
                  color={selectedStop === stop.gmap_link ? "#fff" : "#2C74B3"}
                  style={{ marginRight: 8 }}
                />
                <Text
                  style={[
                    styles.subOptionText,
                    selectedStop === stop.gmap_link && { color: "#fff" },
                  ]}
                >
                  {stop.name}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  placeholder: {
    height: Dimensions.get("window").height * 0.6,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#EAF1FB",
  },
  placeholderText: { color: "#2C74B3" },
  bottomCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: -2 },
    position: "absolute",
    bottom: 0,
    width: "100%",
    paddingBottom: 40,
  },
  status: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 15,
    color: "#2C74B3",
  },
  subOption: {
    padding: 12,
    marginVertical: 4,
    marginLeft: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#f9f9f9",
  },
  subOptionSelected: {
    backgroundColor: "#2C74B3",
    borderColor: "#2C74B3",
  },
  subOptionRow: { flexDirection: "row", alignItems: "center" },
  subOptionText: { fontSize: 15, color: "#444", flexShrink: 1 },
});
