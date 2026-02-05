import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
} from "react-native";
import { fetchMovies, MOVIE_SUB_TYPES } from "../api/tmdb";
import { Dropdown } from "../components/Dropdown";
import { MediaListItem } from "../components/MediaListItem";
import { theme } from "../config/theme";

const PAGE_SIZE = 10;
const PAGE_1 = 1;
const PAGE_2 = 2;

function paginate(arr, page) {
  const start = (page - 1) * PAGE_SIZE;
  return arr.slice(start, start + PAGE_SIZE);
}

export function MoviesTab({ onMoreDetails }) {
  const [subType, setSubType] = useState("now_playing");
  const [page, setPage] = useState(PAGE_1);
  const [allResults, setAllResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchMovies(subType, 1);
      const list = data.results || [];
      setAllResults(list);
      setPage(PAGE_1);
    } catch (e) {
      setError(e.message || "Failed to load movies");
      setAllResults([]);
    } finally {
      setLoading(false);
    }
  }, [subType]);

  useEffect(() => {
    load();
  }, [load]);

  const displayList = paginate(allResults, page);
  const totalPages = Math.ceil((allResults.length || 0) / PAGE_SIZE);
  const hasSecondPage = totalPages >= 2;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Dropdown
          value={subType}
          options={MOVIE_SUB_TYPES}
          onValueChange={setSubType}
        />
      </View>
      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      ) : error ? (
        <View style={styles.centered}>
          <Text style={styles.error}>{error}</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={displayList}
            keyExtractor={(item) => `movie-${item.id}`}
            renderItem={({ item }) => (
              <MediaListItem
                item={item}
                mediaType="movie"
                onMoreDetails={onMoreDetails}
              />
            )}
            contentContainerStyle={styles.list}
            ListEmptyComponent={
              <Text style={styles.empty}>No movies found.</Text>
            }
            refreshControl={
              <RefreshControl
                refreshing={false}
                onRefresh={load}
                tintColor={theme.colors.text}
                colors={[theme.colors.primary]}
              />
            }
          />
          {hasSecondPage && (
            <View style={styles.pagination}>
              <Text
                style={[
                  styles.pageLink,
                  page === PAGE_1 && styles.pageLinkActive,
                ]}
                onPress={() => setPage(PAGE_1)}
              >
                1
              </Text>
              <Text style={styles.pageSep}> </Text>
              <Text
                style={[
                  styles.pageLink,
                  page === PAGE_2 && styles.pageLinkActive,
                ]}
                onPress={() => setPage(PAGE_2)}
              >
                2
              </Text>
            </View>
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: {
    marginTop: 24, // Added margin to match TvTab
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: theme.colors.background,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  list: { paddingVertical: 8, paddingBottom: 24 },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  error: { color: theme.colors.error, fontSize: 16 },
  empty: {
    padding: 24,
    textAlign: "center",
    color: theme.colors.textSecondary,
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 16,
    paddingBottom: 32,
  },
  pageLink: {
    fontSize: 18,
    color: theme.colors.textSecondary,
    paddingHorizontal: 12,
  },
  pageLinkActive: {
    color: theme.colors.primary,
    fontWeight: "700",
    textDecorationLine: "underline",
  },
  pageSep: { fontSize: 18, color: theme.colors.border },
});
