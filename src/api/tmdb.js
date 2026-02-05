const BASE = "https://api.themoviedb.org/3";
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

function getApiKey() {
  return process.env.EXPO_PUBLIC_TMDB_API_KEY || "";
}

function buildUrl(path, params = {}) {
  const key = getApiKey();
  const search = new URLSearchParams({ api_key: key, ...params });
  return `${BASE}${path}?${search.toString()}`;
}

export function getImageUrl(posterPath) {
  if (!posterPath) return null;
  return `${IMAGE_BASE}${posterPath}`;
}

export async function fetchMovies(subType, page = 1) {
  const path = `/movie/${subType}`;
  const url = buildUrl(path, { page });
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Movies API error: ${res.status}`);
  return res.json();
}

export async function fetchTv(subType, page = 1) {
  const path = `/tv/${subType}`;
  const url = buildUrl(path, { page });
  const res = await fetch(url);
  if (!res.ok) throw new Error(`TV API error: ${res.status}`);
  return res.json();
}

export async function search(query, searchType, page = 1) {
  const path = `/search/${searchType}`;
  const url = buildUrl(path, { query, page });
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Search API error: ${res.status}`);
  return res.json();
}

export async function fetchMovieById(id) {
  const url = buildUrl(`/movie/${id}`);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Movie details error: ${res.status}`);
  return res.json();
}

export async function fetchTvById(id) {
  const url = buildUrl(`/tv/${id}`);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`TV details error: ${res.status}`);
  return res.json();
}

export const MOVIE_SUB_TYPES = [
  { value: "now_playing", label: "now_playing" },
  { value: "popular", label: "popular" },
  { value: "top_rated", label: "top_rated" },
  { value: "upcoming", label: "upcoming" },
];

export const TV_SUB_TYPES = [
  { value: "airing_today", label: "airing_today" },
  { value: "on_the_air", label: "on_the_air" },
  { value: "popular", label: "popular" },
  { value: "top_rated", label: "top_rated" },
];

export const SEARCH_TYPES = [
  { value: "movie", label: "movie" },
  { value: "multi", label: "multi" },
  { value: "tv", label: "tv" },
];
