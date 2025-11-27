import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
  ActivityIndicator,
  Modal,
  Linking,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { supabase } from "../config/supabase";

const screenWidth = Dimensions.get("window").width;
const CARD_WIDTH = (screenWidth - 48) / 2;

export default function HomeScreen() {
  const navigation = useNavigation();

  const [ads, setAds] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [news, setNews] = useState<any[]>([]);
  const [loadingNews, setLoadingNews] = useState(true);

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedAd, setSelectedAd] = useState<any | null>(null);

  const [newsModalVisible, setNewsModalVisible] = useState(false);
  const [selectedNews, setSelectedNews] = useState<any | null>(null);

  // Fetch advertisements
  useEffect(() => {
    const fetchAds = async () => {
      const { data, error } = await supabase
        .from("advertisements")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error) setAds(data || []);
      setLoading(false);
    };
    fetchAds();
  }, []);

  // Fetch news
  useEffect(() => {
    const fetchNews = async () => {
      const { data, error } = await supabase
        .from("news")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error) setNews(data || []);
      setLoadingNews(false);
    };
    fetchNews();
  }, []);

  const openAdModal = (ad: any) => {
    setSelectedAd(ad);
    setModalVisible(true);
  };

  const openNewsModal = (newsItem: any) => {
    setSelectedNews(newsItem);
    setNewsModalVisible(true);
  };

  const renderSpot = ({ item }: { item: any }) => (
    <TouchableOpacity onPress={() => openAdModal(item)} activeOpacity={0.8}>
      <View style={styles.spotCard}>
        {item.image_url ? (
          <Image source={{ uri: item.image_url }} style={styles.spotImage} />
        ) : (
          <View style={[styles.spotImage, styles.noImageBox]}>
            <Text style={{ color: "#999" }}>No Image</Text>
          </View>
        )}
        <Text style={styles.spotTitle}>{item.title}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* News Section */}
      <Text style={styles.sectionTitle}>Latest News</Text>
      {loadingNews ? (
        <ActivityIndicator size="large" color="#43BBC0" style={{ marginTop: 20 }} />
      ) : news.length === 0 ? (
        <Text style={styles.emptyText}>No news found.</Text>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.featuredScroll}>
          {news.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.featuredCard}
              onPress={() => openNewsModal(item)}
            >
              {item.image_url ? (
                <Image source={{ uri: item.image_url }} style={styles.featuredImage} />
              ) : (
                <View style={[styles.featuredImage, styles.noImageCenter]}>
                  <Text style={{ color: "#fff" }}>No Image</Text>
                </View>
              )}
              <View style={styles.featuredOverlay} />
              <View style={styles.featuredTextContainer}>
                <Text style={styles.featuredTitle}>{item.title}</Text>
                <Text style={styles.featuredSubtitle} numberOfLines={2}>
                  {item.description}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {/* Just for You Section */}
      <Text style={styles.sectionTitle}>Just for you</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cardScroll}>
        {[
          { id: 1, title: "Location", subtitle: "Find places nearby you.", icon: "location-outline", screen: "Location" },
          { id: 2, title: "Jeepney Codes", subtitle: "Stay ahead of the traffic.", icon: "qr-code-outline", screen: "JeepneyCodes" },
        ].map((item) => (
          <TouchableOpacity key={item.id} style={styles.card} onPress={() => navigation.navigate(item.screen as never)}>
            <View style={styles.cardIconContainer}>
              <Ionicons name={item.icon} size={28} color="#43BBC0" />
            </View>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Best Spots Section */}
      <Text style={styles.sectionTitle}>Best Spots along the Routes</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#43BBC0" style={{ marginTop: 20 }} />
      ) : ads.length === 0 ? (
        <Text style={styles.emptyText}>No spots found.</Text>
      ) : (
        <FlatList
          data={ads}
          renderItem={renderSpot}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.spotList}
          scrollEnabled={false}
        />
      )}

      {/* Ad Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedAd?.image_url && (
              <Image source={{ uri: selectedAd.image_url }} style={styles.modalImage} />
            )}

            <Text style={styles.modalTitle}>{selectedAd?.title}</Text>
            <Text style={styles.modalDescription}>{selectedAd?.description}</Text>

            {/* VIEW ON MAP BUTTON */}
            {selectedAd?.gmap_url && (
              <TouchableOpacity
                style={styles.mapButton}
                onPress={() => Linking.openURL(selectedAd.gmap_url)}
              >
                <Text style={styles.mapButtonText}>View on Map</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
              <Text style={{ color: "#fff", fontWeight: "600" }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* News Modal */}
      <Modal visible={newsModalVisible} animationType="slide" transparent onRequestClose={() => setNewsModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedNews?.image_url && (
              <Image source={{ uri: selectedNews.image_url }} style={styles.modalImage} />
            )}

            <Text style={styles.modalTitle}>{selectedNews?.title}</Text>
            <Text style={styles.modalDescription}>{selectedNews?.description}</Text>

            <TouchableOpacity style={styles.closeButton} onPress={() => setNewsModalVisible(false)}>
              <Text style={{ color: "#fff", fontWeight: "600" }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 50 },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginHorizontal: 20,
    marginVertical: 10,
    color: "#333",
  },

  emptyText: {
    textAlign: "center",
    marginVertical: 20,
    color: "#666",
  },

  featuredScroll: { paddingLeft: 20, paddingRight: 10, marginBottom: 30 },
  featuredCard: {
    width: 220,
    height: 140,
    borderRadius: 16,
    marginRight: 15,
    overflow: "hidden",
    position: "relative",
    elevation: 3,
  },
  featuredImage: { width: "100%", height: "100%", resizeMode: "cover" },
  featuredOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  featuredTextContainer: { position: "absolute", bottom: 12, left: 12 },
  featuredTitle: { color: "#fff", fontSize: 16, fontWeight: "700" },
  featuredSubtitle: { color: "#ddd", fontSize: 12, marginTop: 3 },

  cardScroll: { paddingLeft: 20, paddingRight: 10, marginBottom: 30 },
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 12,
    width: 160,
    marginRight: 15,
    padding: 15,
    alignItems: "center",
    elevation: 2,
  },
  cardIconContainer: {
    backgroundColor: "#e6f7f8",
    padding: 15,
    borderRadius: 50,
    marginBottom: 10,
  },
  cardTitle: { fontSize: 15, fontWeight: "700", textAlign: "center", color: "#333" },
  cardSubtitle: { fontSize: 12, textAlign: "center", color: "#666", marginTop: 5 },

  spotList: { paddingHorizontal: 16, paddingBottom: 20 },
  spotCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    margin: 8,
    width: CARD_WIDTH,
    elevation: 2,
    marginBottom: 40,
  },
  spotImage: { width: "100%", height: 120, resizeMode: "cover" },
  noImageBox: { justifyContent: "center", alignItems: "center" },
  spotTitle: { padding: 10, fontSize: 14, fontWeight: "600", color: "#333" },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
  },
  modalImage: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    marginBottom: 15,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
    color: "#333",
  },
  modalDescription: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 20,
  },

  // ⭐ NEW STYLES
  mapButton: {
    backgroundColor: "#1E88E5",
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 8,
    marginBottom: 15,
  },
  mapButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },

  closeButton: {
    backgroundColor: "#43BBC0",
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
});
