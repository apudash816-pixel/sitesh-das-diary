/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect, useRef } from 'react';
import { App as CapacitorApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { Home, Search, Heart, Settings } from 'lucide-react';
import type { CategoryId, DiaryHistoryState, ScreenRoute } from './types/diary';
import { useDiaryStore, toBengaliDigits } from './hooks/useDiaryStore';
import { HomeScreen } from './components/HomeScreen';
import { CategoryScreen } from './components/CategoryScreen';
import { LyricsScreen } from './components/LyricsScreen';
import { SearchScreen } from './components/SearchScreen';
import { FavoritesScreen } from './components/FavoritesScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { PWAInstallButton, OfflineIndicator } from './components/PWAInstallButton';

const HOME_ROUTE: ScreenRoute = { name: 'home' };

function areRoutesEqual(a: ScreenRoute, b: ScreenRoute): boolean {
  if (a.name !== b.name) return false;
  if (a.name === 'category' && b.name === 'category') {
    return a.categoryId === b.categoryId;
  }
  if (a.name === 'lyrics' && b.name === 'lyrics') {
    return a.songId === b.songId && a.fromScreen === b.fromScreen;
  }
  return true;
}

function isDiaryHistoryState(value: unknown): value is DiaryHistoryState {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<DiaryHistoryState>;
  return (
    candidate.__siteshDiary === true &&
    typeof candidate.depth === 'number' &&
    Number.isFinite(candidate.depth) &&
    candidate.depth >= 0 &&
    !!candidate.route &&
    typeof candidate.route === 'object' &&
    typeof candidate.route.name === 'string'
  );
}

export default function App() {
  const store = useDiaryStore();
  const [route, setRoute] = useState<ScreenRoute>(HOME_ROUTE);
  const [lastCategoryId, setLastCategoryId] = useState<CategoryId>('lokenath');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const historyInitializedRef = useRef(false);
  const historyDepthRef = useRef(0);
  const currentRouteRef = useRef<ScreenRoute>(HOME_ROUTE);
  const lastCategoryIdRef = useRef<CategoryId>('lokenath');
  const getCategoryByIdRef = useRef(store.getCategoryById);
  const getSongByIdRef = useRef(store.getSongById);

  getCategoryByIdRef.current = store.getCategoryById;
  getSongByIdRef.current = store.getSongById;

  const validateRoute = useCallback((candidate: ScreenRoute): ScreenRoute => {
    switch (candidate.name) {
      case 'home':
      case 'search':
      case 'favorites':
      case 'settings':
        return candidate;
      case 'category':
        return getCategoryByIdRef.current(candidate.categoryId) ? candidate : HOME_ROUTE;
      case 'lyrics':
        return getSongByIdRef.current(candidate.songId) ? candidate : HOME_ROUTE;
      default:
        return HOME_ROUTE;
    }
  }, []);

  // Initialize base history entry and synchronize with browser/Android Back button
  useEffect(() => {
    if (!historyInitializedRef.current) {
      historyInitializedRef.current = true;
      const existing = window.history.state;

      if (isDiaryHistoryState(existing)) {
        const validRoute = validateRoute(existing.route);
        const validCategory = getCategoryByIdRef.current(existing.lastCategoryId)
          ? existing.lastCategoryId
          : 'lokenath';
        const restoredState: DiaryHistoryState = {
          __siteshDiary: true,
          depth: existing.depth,
          route: validRoute,
          lastCategoryId: validCategory,
          modal: null,
        };
        window.history.replaceState(restoredState, '');
        historyDepthRef.current = restoredState.depth;
        currentRouteRef.current = validRoute;
        lastCategoryIdRef.current = validCategory;
        setRoute(validRoute);
        setLastCategoryId(validCategory);
      } else {
        const initialState: DiaryHistoryState = {
          __siteshDiary: true,
          depth: 0,
          route: HOME_ROUTE,
          lastCategoryId: 'lokenath',
          modal: null,
        };
        window.history.replaceState(initialState, '');
        historyDepthRef.current = 0;
        currentRouteRef.current = HOME_ROUTE;
        lastCategoryIdRef.current = 'lokenath';
      }
    }

    const handlePopState = (event: PopStateEvent) => {
      if (isDiaryHistoryState(event.state)) {
        const nextRoute = validateRoute(event.state.route);
        const nextCategory = getCategoryByIdRef.current(event.state.lastCategoryId)
          ? event.state.lastCategoryId
          : 'lokenath';

        historyDepthRef.current = event.state.depth;
        if (lastCategoryIdRef.current !== nextCategory) {
          lastCategoryIdRef.current = nextCategory;
          setLastCategoryId(nextCategory);
        }

        // Only update screen and scroll when the route actually changes
        // (avoids jumping or scrolling when popping a modal overlay on the same screen).
        if (!areRoutesEqual(currentRouteRef.current, nextRoute)) {
          currentRouteRef.current = nextRoute;
          setRoute(nextRoute);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        return;
      }

      historyDepthRef.current = 0;
      if (!areRoutesEqual(currentRouteRef.current, HOME_ROUTE)) {
        currentRouteRef.current = HOME_ROUTE;
        setRoute(HOME_ROUTE);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [validateRoute]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigate = useCallback(
    (
      nextRoute: ScreenRoute,
      options?: { replace?: boolean; categoryId?: CategoryId }
    ) => {
      const targetCategoryId = options?.categoryId ?? lastCategoryIdRef.current;

      if (areRoutesEqual(currentRouteRef.current, nextRoute)) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const nextDepth = options?.replace
        ? historyDepthRef.current
        : historyDepthRef.current + 1;

      const nextState: DiaryHistoryState = {
        __siteshDiary: true,
        depth: nextDepth,
        route: nextRoute,
        lastCategoryId: targetCategoryId,
        modal: null,
      };

      if (options?.replace) {
        window.history.replaceState(nextState, '');
      } else {
        window.history.pushState(nextState, '');
      }

      historyDepthRef.current = nextDepth;
      currentRouteRef.current = nextRoute;
      lastCategoryIdRef.current = targetCategoryId;
      setLastCategoryId(targetCategoryId);
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const goBack = useCallback(
    (fallbackRoute: ScreenRoute) => {
      if (historyDepthRef.current > 0) {
        window.history.back();
        return;
      }
      navigate(fallbackRoute, { replace: true });
    },
    [navigate]
  );

  // Handle native Android hardware Back button via Capacitor without disrupting browser popstate
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    let disposed = false;
    let listenerHandle: { remove: () => Promise<void> } | null = null;

    CapacitorApp.addListener('backButton', ({ canGoBack }) => {
      const currentState = window.history.state as Partial<DiaryHistoryState> | null;
      const isModalOpen =
        Boolean(currentState?.modal) ||
        document.querySelector('[role="dialog"][aria-modal="true"]') !== null;

      if (isModalOpen) {
        if (historyDepthRef.current > 0 || canGoBack) {
          window.history.back();
        }
        return;
      }

      if (currentRouteRef.current.name !== 'home' || historyDepthRef.current > 0) {
        if (historyDepthRef.current > 0 || canGoBack) {
          window.history.back();
        } else {
          navigate(HOME_ROUTE, { replace: true });
        }
        return;
      }

      CapacitorApp.exitApp();
    })
      .then((handle) => {
        if (disposed) {
          void handle.remove();
        } else {
          listenerHandle = handle;
        }
      })
      .catch(() => {
        // Ignore listener registration errors outside native Capacitor runtimes
      });

    return () => {
      disposed = true;
      if (listenerHandle) {
        void listenerHandle.remove();
      }
    };
  }, [navigate]);

  const goHome = useCallback(() => {
    if (areRoutesEqual(currentRouteRef.current, HOME_ROUTE)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (historyDepthRef.current > 0) {
      window.history.go(-historyDepthRef.current);
      return;
    }
    navigate(HOME_ROUTE, { replace: true });
  }, [navigate]);

  const handleSelectCategory = useCallback(
    (categoryId: CategoryId, replace = false) => {
      navigate(
        { name: 'category', categoryId },
        { replace, categoryId }
      );
    },
    [navigate]
  );

  const handleSelectSong = useCallback(
    (
      songId: string,
      fromScreen: 'home' | 'category' | 'search' | 'favorites',
      replace = false
    ) => {
      const song = store.getSongById(songId);
      navigate(
        { name: 'lyrics', songId, fromScreen },
        { replace, categoryId: song?.categoryId ?? lastCategoryIdRef.current }
      );
    },
    [navigate, store]
  );

  const handleToggleFavorite = useCallback(
    (songId: string) => {
      const added = store.toggleFavorite(songId);
      showToast(added ? 'প্রিয় তালিকায় সংরক্ষিত হয়েছে' : 'প্রিয় তালিকা থেকে সরানো হয়েছে');
    },
    [store, showToast]
  );

  const handleBackFromLyrics = useCallback(() => {
    let fallback: ScreenRoute = HOME_ROUTE;
    if (route.name === 'lyrics') {
      if (route.fromScreen === 'search') {
        fallback = { name: 'search' };
      } else if (route.fromScreen === 'favorites') {
        fallback = { name: 'favorites' };
      } else if (route.fromScreen === 'category') {
        fallback = { name: 'category', categoryId: lastCategoryId };
      }
    }
    goBack(fallback);
  }, [route, lastCategoryId, goBack]);

  const activeNavKey =
    route.name === 'category'
      ? 'category'
      : route.name === 'lyrics'
      ? route.fromScreen ?? 'home'
      : route.name;

  const searchResults = store.searchSongs(searchQuery);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden flex flex-col bg-[#FAF6EE] text-[#142219] dark:bg-[#0D1511] dark:text-[#EDE8DC] transition-colors duration-150">
      {/* Top Navigation Bar — safe-area padded for notched & punch-hole Android displays */}
      <header className="sticky top-0 z-30 safe-header border-b border-[#113A22]/10 dark:border-white/10">
        <div className="mx-auto flex min-h-[56px] md:min-h-[64px] max-w-6xl items-center justify-between gap-2 sm:gap-6 px-3 sm:px-6 lg:px-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={goHome}
            className="min-h-[44px] max-w-[60vw] sm:max-w-none truncate inline-flex items-center font-bengali-serif text-lg sm:text-xl font-bold tracking-tight text-[#113A22] dark:text-[#EDE8DC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#113A22]"
          >
            {store.database.appNameBn}
          </button>

          {/* Zone 2: Desktop single-line text navigation links */}
          <nav
            aria-label="প্রধান নেভিগেশন"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            <button
              type="button"
              onClick={goHome}
              className={`min-h-[44px] py-2 transition-colors whitespace-nowrap shrink-0 ${
                activeNavKey === 'home'
                  ? 'text-[#113A22] font-semibold underline decoration-2 underline-offset-8 dark:text-[#A3D9B5]'
                  : 'text-[#4F6155] hover:text-[#113A22] dark:text-[#9CB0A3] dark:hover:text-[#EDE8DC]'
              }`}
            >
              হোম
            </button>

            <button
              type="button"
              onClick={() => handleSelectCategory(lastCategoryId)}
              className={`min-h-[44px] py-2 transition-colors whitespace-nowrap shrink-0 ${
                activeNavKey === 'category'
                  ? 'text-[#113A22] font-semibold underline decoration-2 underline-offset-8 dark:text-[#A3D9B5]'
                  : 'text-[#4F6155] hover:text-[#113A22] dark:text-[#9CB0A3] dark:hover:text-[#EDE8DC]'
              }`}
            >
              বিভাগসমূহ
            </button>

            <button
              type="button"
              onClick={() => navigate({ name: 'favorites' })}
              className={`min-h-[44px] py-2 transition-colors whitespace-nowrap shrink-0 ${
                activeNavKey === 'favorites'
                  ? 'text-[#113A22] font-semibold underline decoration-2 underline-offset-8 dark:text-[#A3D9B5]'
                  : 'text-[#4F6155] hover:text-[#113A22] dark:text-[#9CB0A3] dark:hover:text-[#EDE8DC]'
              }`}
            >
              প্রিয় গান ({toBengaliDigits(store.favoriteSongs.length)})
            </button>

            <button
              type="button"
              onClick={() => navigate({ name: 'settings' })}
              className={`min-h-[44px] py-2 transition-colors whitespace-nowrap shrink-0 ${
                activeNavKey === 'settings'
                  ? 'text-[#113A22] font-semibold underline decoration-2 underline-offset-8 dark:text-[#A3D9B5]'
                  : 'text-[#4F6155] hover:text-[#113A22] dark:text-[#9CB0A3] dark:hover:text-[#EDE8DC]'
              }`}
            >
              সেটিংস
            </button>
          </nav>

          {/* Zone 3: Primary Action (Install + Search on desktop, Install + Search + Favorites icons on mobile) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <PWAInstallButton
              variant="header"
              onInstalled={() => showToast('সিতেশ দাশ ডায়েরি সফলভাবে ইনস্টল হয়েছে')}
            />
            <button
              type="button"
              onClick={() => navigate({ name: 'search' })}
              aria-label="গান অনুসন্ধান করুন"
              className="inline-flex min-h-[44px] min-w-[44px] md:min-w-0 items-center justify-center gap-2 rounded-xl md:bg-[#113A22] md:px-4 md:py-2 text-sm font-medium text-[#113A22] md:text-[#FAF6EE] hover:bg-[#EBF1EC] md:hover:bg-[#0B2918] dark:text-[#EDE8DC] md:dark:bg-[#2F7D4F] md:dark:text-white md:dark:hover:bg-[#256740] transition-colors whitespace-nowrap shrink-0"
            >
              <Search className="h-5 w-5 md:h-4 md:w-4" />
              <span className="hidden md:inline">অনুসন্ধান</span>
            </button>

            <button
              type="button"
              onClick={() => navigate({ name: 'favorites' })}
              aria-label="প্রিয় গান"
              className="md:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#A81B18] hover:bg-[#EBF1EC] dark:text-[#F06C68] dark:hover:bg-[#1C2D24] transition-colors"
            >
              <Heart
                className="h-5 w-5"
                fill={store.favoriteSongs.length > 0 ? 'currentColor' : 'none'}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`mx-auto w-full max-w-6xl min-w-0 flex-1 ${
          route.name === 'lyrics'
            ? 'pt-3 md:pt-5 safe-main-lyrics'
            : 'pt-6 md:pt-10 safe-main'
        }`}
      >
        {route.name === 'home' && (
          <HomeScreen
            lyricist={store.lyricist}
            categories={store.categories}
            totalSongCount={store.allSongs.length}
            favoriteCount={store.favoriteSongs.length}
            getCategorySongCount={(id) => store.getSongsByCategory(id).length}
            onSelectCategory={handleSelectCategory}
            onOpenSearch={() => navigate({ name: 'search' })}
            onOpenFavorites={() => navigate({ name: 'favorites' })}
            onOpenSettings={() => navigate({ name: 'settings' })}
            onNotify={showToast}
          />
        )}

        {route.name === 'category' && (
          <CategoryScreen
            category={store.getCategoryById(route.categoryId)}
            allCategories={store.categories}
            songs={store.getSongsByCategory(route.categoryId)}
            isFavorite={store.isFavorite}
            onSelectCategory={(id) => handleSelectCategory(id, true)}
            onSelectSong={(songId) => handleSelectSong(songId, 'category')}
            onToggleFavorite={handleToggleFavorite}
            onBackHome={() => goBack(HOME_ROUTE)}
          />
        )}

        {route.name === 'lyrics' && (() => {
          const currentSong = store.getSongById(route.songId);
          const currentCat = currentSong
            ? store.getCategoryById(currentSong.categoryId)
            : null;
          const siblings = currentSong
            ? store.getSongsByCategory(currentSong.categoryId)
            : [];

          return (
            <LyricsScreen
              song={currentSong}
              category={currentCat}
              siblingSongs={siblings}
              isFavorite={currentSong ? store.isFavorite(currentSong.id) : false}
              fontSize={store.lyricsFontSize}
              onChangeFontSize={store.setLyricsFontSize}
              onToggleFavorite={handleToggleFavorite}
              onSelectSong={(songId) =>
                handleSelectSong(songId, route.fromScreen ?? 'category', true)
              }
              onBack={handleBackFromLyrics}
              onNotify={showToast}
            />
          );
        })()}

        {route.name === 'search' && (
          <SearchScreen
            query={searchQuery}
            onQueryChange={setSearchQuery}
            results={searchResults}
            categories={store.categories}
            getCategoryById={store.getCategoryById}
            isFavorite={store.isFavorite}
            onSelectSong={(songId) => handleSelectSong(songId, 'search')}
            onToggleFavorite={handleToggleFavorite}
            onBackHome={() => goBack(HOME_ROUTE)}
          />
        )}

        {route.name === 'favorites' && (
          <FavoritesScreen
            favoriteSongs={store.favoriteSongs}
            getCategoryById={store.getCategoryById}
            onSelectSong={(songId) => handleSelectSong(songId, 'favorites')}
            onToggleFavorite={handleToggleFavorite}
            onExploreHome={() => goBack(HOME_ROUTE)}
          />
        )}

        {route.name === 'settings' && (
          <SettingsScreen
            database={store.database}
            theme={store.theme}
            onChangeTheme={store.setTheme}
            fontSize={store.lyricsFontSize}
            onChangeFontSize={store.setLyricsFontSize}
            onBackHome={() => goBack(HOME_ROUTE)}
            onNotify={showToast}
          />
        )}
      </main>

      {/* Quiet Desktop Footer */}
      <footer className="hidden md:block border-t border-[#113A22]/10 py-6 dark:border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 lg:px-8 text-xs text-[#617467] dark:text-[#8EA396]">
          <span>© সিতেশ দাশ ডায়েরি · গীতিকার সিতেশ দাশ</span>
          <span>অফলাইন বাংলা গীতিকথা সংকলন</span>
        </div>
      </footer>

      {/* Mobile Bottom Thumb-Zone Navigation — safe-area padded for Android gesture bars */}
      <nav
        aria-label="মোবাইল নেভিগেশন"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 safe-bottom-nav border-t border-[#113A22]/12 dark:border-white/10"
      >
        <div className="grid h-[60px] grid-cols-4 items-center">
          <button
            type="button"
            onClick={goHome}
            className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
              activeNavKey === 'home' || activeNavKey === 'category'
                ? 'text-[#113A22] dark:text-[#8CE0AA]'
                : 'text-[#617467] dark:text-[#8EA396]'
            }`}
          >
            <Home className="h-5 w-5" strokeWidth={activeNavKey === 'home' || activeNavKey === 'category' ? 2.3 : 1.8} />
            <span>হোম</span>
          </button>

          <button
            type="button"
            onClick={() => navigate({ name: 'search' })}
            className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
              activeNavKey === 'search'
                ? 'text-[#113A22] dark:text-[#8CE0AA]'
                : 'text-[#617467] dark:text-[#8EA396]'
            }`}
          >
            <Search className="h-5 w-5" strokeWidth={activeNavKey === 'search' ? 2.3 : 1.8} />
            <span>অনুসন্ধান</span>
          </button>

          <button
            type="button"
            onClick={() => navigate({ name: 'favorites' })}
            className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
              activeNavKey === 'favorites'
                ? 'text-[#A81B18] dark:text-[#F06C68]'
                : 'text-[#617467] dark:text-[#8EA396]'
            }`}
          >
            <Heart
              className="h-5 w-5"
              fill={activeNavKey === 'favorites' ? 'currentColor' : 'none'}
              strokeWidth={activeNavKey === 'favorites' ? 2.3 : 1.8}
            />
            <span>প্রিয়</span>
          </button>

          <button
            type="button"
            onClick={() => navigate({ name: 'settings' })}
            className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
              activeNavKey === 'settings'
                ? 'text-[#113A22] dark:text-[#8CE0AA]'
                : 'text-[#617467] dark:text-[#8EA396]'
            }`}
          >
            <Settings className="h-5 w-5" strokeWidth={activeNavKey === 'settings' ? 2.3 : 1.8} />
            <span>সেটিংস</span>
          </button>
        </div>
      </nav>

      {/* Offline Connectivity Indicator */}
      <OfflineIndicator />

      {/* Non-blocking Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed safe-floating-bottom left-1/2 z-50 max-w-[calc(100vw-24px)] -translate-x-1/2 rounded-xl bg-[#113A22] px-4 py-2.5 text-center text-sm font-medium text-[#FAF6EE] shadow-lg dark:bg-[#2F7D4F] dark:text-white"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
