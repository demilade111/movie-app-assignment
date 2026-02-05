import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
} from "react-native";
import { fetchMovieById, fetchTvById, getImageUrl } from "../api/tmdb";
import { theme } from "../config/theme";

export function ShowScreen({ route, navigation }) {
  if (!route.params) {
    return (
      <View style={styles.centered}>
        <Text style={styles.error}>No data provided.</Text>
      </View>
    );
  }
  const { id, mediaType } = route.params;
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      if (mediaType === "movie") {
        const d = await fetchMovieById(id);
        setDetails(d);
      } else {
        const d = await fetchTvById(id);
        setDetails(d);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load details");
      setDetails(null);
    } finally {
      setLoading(false);
    }
  }, [id, mediaType]);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (error || !details) {
    return (
      <View style={styles.centered}>
        <Text style={styles.error}>{error || "Not found"}</Text>
      </View>
    );
  }

  const title = details.title || details.name;
  const date = details.release_date || details.first_air_date || "";

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
      </View>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: getImageUrl(details.poster_path) || undefined }}
          style={styles.poster}
          resizeMode="cover"
        />
      </View>
      <View style={styles.body}>
        <Text style={styles.overview}>
          {details.overview || "No overview available."}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.meta}>
            Popularity: {Number(details.popularity || 0).toFixed(3)} | Release
            Date: {date}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  content: { paddingBottom: 32, padding: 20 },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  error: { color: "red", fontSize: 18 },
  header: {
    marginBottom: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#000",
    textAlign: "center",
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  poster: {
    width: 250, // Fixed width? or percentage. Screenshot looks like a fixed reasonable size.
    height: 350,
    backgroundColor: "#ccc",
  },
  body: {
    marginBottom: 20,
  },
  overview: {
    fontSize: 14,
    color: "#333",
    lineHeight: 20,
    marginBottom: 20,
  },
  footer: {
    marginTop: 10,
  },
  meta: {
    fontSize: 12,
    color: "#666",
  },
});
