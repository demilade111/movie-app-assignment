import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { getImageUrl } from "../api/tmdb";
import { theme } from "../config/theme";

export function MediaListItem({ item, mediaType, onMoreDetails }) {
  const title = item.title || item.name;
  const date = item.release_date || item.first_air_date || "";

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: getImageUrl(item.poster_path) || undefined }}
        style={styles.poster}
        resizeMode="cover"
      />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
        <Text style={styles.meta}>Popularity: {item.popularity}</Text>
        <Text style={styles.meta}>Release Date: {date}</Text>

        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={() => onMoreDetails(item.id, mediaType)}
        >
          <Text style={styles.buttonText}>More Details</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginVertical: 12, 
    alignItems: "flex-start",
    borderBottomWidth: 1,
    borderColor: "#eee",
    paddingBottom: 12, // Increased internal padding
  },
  poster: {
    width: 100,
    height: 150, // Portrait aspect ratio
    backgroundColor: "#ccc",
    marginRight: 12,
    borderRadius: 8, // Rounded corners for poster
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
    height: 150, // Match poster height
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 4,
  },
  meta: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    marginBottom: 2,
  },
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
    paddingVertical: 8,
    alignItems: "center",
    marginTop: "auto",
    width: "100%",
  },
  buttonText: {
    color: theme.colors.white,
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
});
