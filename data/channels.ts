import type { Channel, VOD } from "@/utils/filters";

export const CHANNELS: Channel[] = [
  { id: "sports-1", name: "Sports One", category: "Sports", hd: true },
  { id: "news-24", name: "News 24", category: "News", hd: true },
  { id: "movies-hd", name: "Movies HD", category: "Movies", hd: true },
  { id: "kids-fun", name: "Kids Fun", category: "Kids" },
];

export const VODS: VOD[] = [
  { id: "movie-1", title: "Action Blast", genre: "Action", year: 2024 },
  { id: "movie-2", title: "Drama Nights", genre: "Drama", year: 2023 },
  { id: "docu-1", title: "Nature Deep Dive", genre: "Documentary", year: 2022 },
];
