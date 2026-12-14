import { useState, useEffect, useCallback, useMemo } from 'react';
import rawDiaryData from '../data/diaryData.json';
import type { CategoryId, DiaryDatabase, Song, ThemeMode } from '../types/diary';

const STORAGE_KEYS = {
  FAVORITES: 'sitesh_das_diary_favorites_v1',
  THEME: 'sitesh_das_diary_theme_v1',
  FONT_SIZE: 'sitesh_das_diary_font_size_v1',
} as const;

export const MIN_LYRICS_FONT_SIZE = 14;
export const MAX_LYRICS_FONT_SIZE = 30;
export const DEFAULT_LYRICS_FONT_SIZE = 18;

const diaryData = rawDiaryData as DiaryDatabase;

function readInitialFavorites(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.FAVORITES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === 'string');
    }
  } catch {
    // Ignore storage access failures in restricted environments
  }
  return [];
}

function readInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage access failures
  }
  return 'light';
}

function readInitialFontSize(): number {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.FONT_SIZE);
    if (saved) {
      const parsed = Number(saved);
      if (
        Number.isFinite(parsed) &&
        parsed >= MIN_LYRICS_FONT_SIZE &&
        parsed <= MAX_LYRICS_FONT_SIZE
      ) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage access failures
  }
  return DEFAULT_LYRICS_FONT_SIZE;
}

export function toBengaliDigits(value: number | string): string {
  const digits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(value).replace(/\d/g, (d) => digits[Number(d)] ?? d);
}

export function useDiaryStore() {
  const [favoriteIds, setFavoriteIds] = useState<string[]>(readInitialFavorites);
  const [theme, setThemeState] = useState<ThemeMode>(readInitialTheme);
  const [lyricsFontSize, setLyricsFontSizeState] = useState<number>(readInitialFontSize);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage write errors
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.FONT_SIZE, String(lyricsFontSize));
    } catch {
      // Ignore storage write errors
    }
  }, [lyricsFontSize]);

  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  const isFavorite = useCallback(
    (songId: string) => favoriteSet.has(songId),
    [favoriteSet]
  );

  const toggleFavorite = useCallback((songId: string): boolean => {
    let added = false;
    setFavoriteIds((prev) => {
      if (prev.includes(songId)) {
        added = false;
        return prev.filter((id) => id !== songId);
      }
      added = true;
      return [songId, ...prev];
    });
    return added;
  }, []);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    setThemeState(nextTheme);
  }, []);

  const setLyricsFontSize = useCallback((nextSize: number) => {
    const clamped = Math.min(MAX_LYRICS_FONT_SIZE, Math.max(MIN_LYRICS_FONT_SIZE, Math.round(nextSize)));
    setLyricsFontSizeState(clamped);
  }, []);

  const categories = useMemo(
    () => [...diaryData.categories].sort((a, b) => a.order - b.order),
    []
  );

  const getCategoryById = useCallback(
    (categoryId: CategoryId) => categories.find((c) => c.id === categoryId) ?? null,
    [categories]
  );

  const getSongsByCategory = useCallback(
    (categoryId: CategoryId): Song[] =>
      diaryData.songs.filter((song) => song.categoryId === categoryId),
    []
  );

  const getSongById = useCallback(
    (songId: string): Song | null =>
      diaryData.songs.find((song) => song.id === songId) ?? null,
    []
  );

  const favoriteSongs = useMemo(
    () =>
      favoriteIds
        .map((id) => diaryData.songs.find((s) => s.id === id))
        .filter((s): s is Song => Boolean(s)),
    [favoriteIds]
  );

  const searchSongs = useCallback(
    (query: string): Song[] => {
      const normalized = query.trim().normalize('NFC').toLowerCase();
      if (!normalized) return [];

      const titleMatches: Song[] = [];
      const bodyMatches: Song[] = [];

      for (const song of diaryData.songs) {
        const category = categories.find((c) => c.id === song.categoryId);
        const titleBn = song.titleBn.normalize('NFC').toLowerCase();
        const titleEn = song.titleEn.toLowerCase();
        const catBn = category?.nameBn.normalize('NFC').toLowerCase() ?? '';
        const catEn = category?.nameEn.toLowerCase() ?? '';

        if (
          titleBn.includes(normalized) ||
          titleEn.includes(normalized) ||
          catBn.includes(normalized) ||
          catEn.includes(normalized)
        ) {
          titleMatches.push(song);
        } else if (song.lyricsBn.normalize('NFC').toLowerCase().includes(normalized)) {
          bodyMatches.push(song);
        }
      }

      return [...titleMatches, ...bodyMatches];
    },
    [categories]
  );

  return {
    database: diaryData,
    lyricist: diaryData.lyricist,
    categories,
    allSongs: diaryData.songs,
    favoriteIds,
    favoriteSongs,
    isFavorite,
    toggleFavorite,
    theme,
    setTheme,
    lyricsFontSize,
    setLyricsFontSize,
    getCategoryById,
    getSongsByCategory,
    getSongById,
    searchSongs,
  };
}
