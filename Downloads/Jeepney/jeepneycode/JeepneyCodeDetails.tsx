import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import { WebView } from "react-native-webview";
import { supabase } from "../config/supabase";
import { useRoute } from "@react-navigation/native";

export default function LocationDetails() {
  const route = useRoute();
  const { id } = route.params;

  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch one route by id
  useEffect(() => {
    const fetchLocation = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("routes")
        .select("id, number, origin, destination, description, gmap_link")
        .eq("id", id)
        .single();

      if (error) {
        console.log("Error fetching location:", error.message);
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
        <Text>No route found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Map Embed */}
      <WebView
        originWhitelist={["*"]}
        source={{
          html: `<iframe 
            src="${location.gmap_link || "https://www.google.com/maps"}"
            width="100%" 
            height="100%" 
            style="border:0;" 
            allowfullscreen 
            loading="lazy">
          </iframe>`,
        }}
        style={{ height: Dimensions.get("window").height * 0.6 }}
      />

      {/* Route Information */}
      <View style={styles.bottomCard}>
        <Text style={styles.status}>🚍 Route Information</Text>

        <View style={styles.detailBox}>
          <Text style={styles.detail}>
            🚌 <Text style={styles.detailBold}>Jeepney:</Text> {location.number}
          </Text>
          <Text style={styles.detail}>
            📍 <Text style={styles.detailBold}>Origin:</Text> {location.origin}
          </Text>
          <Text style={styles.detail}>
            🏁 <Text style={styles.detailBold}>Destination:</Text>{" "}
            {location.destination}
          </Text>
          {location.description && (
            <Text style={styles.detail}>
              📝 <Text style={styles.detailBold}>Description:</Text>{" "}
              {location.description}
            </Text>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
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
  },
  status: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 15,
    color: "#2C74B3",
  },
  detailBox: {
    backgroundColor: "#F4F6F8",
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
  },
  detail: { fontSize: 15, color: "#333", marginVertical: 2 },
  detailBold: { fontWeight: "600", color: "#000" },
});
