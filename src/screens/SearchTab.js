import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { search, SEARCH_TYPES } from "../api/tmdb";
import { Dropdown } from "../components/Dropdown"; // We might need to adjust Dropdown to be flexible width
import { MediaListItem } from "../components/MediaListItem";
import { theme } from "../config/theme";

const PAGE_SIZE = 10;
const PAGE_1 = 1;

function paginate(arr, page) {
  const start = (page - 1) * PAGE_SIZE;
  return arr.slice(start, start + PAGE_SIZE);
}

function normMulti(item) {
  const mt = (item.media_type || "").toLowerCase();
  if (mt === "movie" || mt === "tv") return { item, mediaType: mt };
  return null;
}

export function SearchTab({ onMoreDetails }) {
  const [query, setQuery] = useState("");
  const [searchType, setSearchType] = useState("multi"); // Default multi as per screenshot? Screenshot says "multi"
  const [page, setPage] = useState(PAGE_1);
  const [allResults, setAllResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);

  const runSearch = useCallback(async () => {
    const q = (query || "").trim();
    if (!q) {
      // setError('Please enter a search query'); // Screenshot shows validation
      return;
    }
    setLoading(true);
    setError(null);
    setSearched(true);
    try {
      const data = await search(q, searchType, 1);
      let list = data.results || [];
      if (searchType === "multi") {
        list = list
          .map(normMulti)
          .filter(Boolean)
          .map((x) => x.item);
      }
      setAllResults(list);
      setPage(PAGE_1);
    } catch (e) {
      setError(e.message || "Search failed");
      setAllResults([]);
    } finally {
      setLoading(false);
    }
  }, [query, searchType]);

  const displayList = paginate(allResults, page);
  const totalPages = Math.ceil((allResults.length || 0) / PAGE_SIZE);

  const getMediaType = (item) => {
    if (searchType === "multi") {
      const mt = (item.media_type || "").toLowerCase();
      return mt === "tv" ? "tv" : "movie";
    }
    return searchType === "tv" ? "tv" : "movie";
  };

  const hasQuery = !!query.trim();
  const showPromptMessage = !searched && !loading;
  // If searched and no results, show list empty component

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={100}
    >
      <View style={styles.form}>
        <Text style={styles.label}>
          Search Movie/TV Show Name<Text style={styles.req}>*</Text>
        </Text>
        <View style={styles.inputContainer}>
          <Ionicons name="search" size={20} color="#999" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="i.e. James Bond, CSI"
            placeholderTextColor="#999"
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={runSearch}
            returnKeyType="search"
          />
        </View>

        <Text style={styles.label}>
          Choose Search Type<Text style={styles.req}>*</Text>
        </Text>
        <View style={styles.row}>
          <View style={styles.dropFlex}>
            {/* Reuse Dropdown but ensure it fits */}
            <Dropdown
              label="" // No label inside
              value={searchType}
              options={SEARCH_TYPES}
              onValueChange={setSearchType}
            />
          </View>
          <TouchableOpacity
            style={styles.searchButton}
            onPress={runSearch}
            activeOpacity={0.8}
          >
            <Ionicons
              name="search"
              size={18}
              color="#fff"
              style={{ marginRight: 6 }}
            />
            <Text style={styles.searchButtonText}>Search</Text>
          </TouchableOpacity>
        </View>
      </View>

      {showPromptMessage ? (
        <View style={styles.centered}>
          <Text style={styles.prompt}>Please initiate a search</Text>
        </View>
      ) : loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      ) : error ? (
        <View style={styles.centered}>
          <Text style={styles.error}>{error}</Text>
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          {/* If searched and empty, FlatList EmptyComponent handles it */}
          <FlatList
            data={displayList}
            keyExtractor={(item) => `search-${item.id}`}
            renderItem={({ item }) => (
              <MediaListItem
                item={item}
                mediaType={getMediaType(item)}
                onMoreDetails={onMoreDetails}
              />
            )}
            contentContainerStyle={styles.list}
            ListEmptyComponent={
              <Text style={styles.empty}>No results found.</Text>
            }
          />
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  form: {
    padding: 16,
    backgroundColor: "#fff",
    // No border? Screenshot looks clean
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  req: { color: "red" },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    paddingHorizontal: 8,
    marginBottom: 16,
    backgroundColor: "#f9f9f9", // Slight gray?
  },
  icon: { marginRight: 8 },
  input: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
    color: "#333",
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start", // Align top
  },
  dropFlex: {
    flex: 2, // Dropdown takes more space? or equal? Screenshot: Dropdown ~60%, Button ~40%
    marginRight: 12,
  },
  searchButton: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.primary,
    paddingVertical: 12, // Match height of dropdown approx
    borderRadius: 4,
    height: 50, // Fixed height to match dropdown
    marginTop: 2, // Alignment adjustment if needed
  },
  searchButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
  },
  list: { paddingVertical: 8 },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  prompt: {
    fontSize: 22,
    fontWeight: "700",
    color: "#333",
    textAlign: "center",
  },
  error: { color: theme.colors.error, fontSize: 16 },
  empty: { padding: 24, textAlign: "center", color: "#666" },
});
