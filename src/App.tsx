/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect } from 'react';
import { Home, Search, Heart, Settings } from 'lucide-react';
import type { CategoryId, ScreenRoute } from './types/diary';
import { useDiaryStore, toBengaliDigits } from './hooks/useDiaryStore';
import { HomeScreen } from './components/HomeScreen';
import { CategoryScreen } from './components/CategoryScreen';
import { LyricsScreen } from './components/LyricsScreen';
import { SearchScreen } from './components/SearchScreen';
import { FavoritesScreen } from './components/FavoritesScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { PWAInstallButton, OfflineIndicator } from './components/PWAInstallButton';

export default function App() {
  const store = useDiaryStore();
  const [route, setRoute] = useState<ScreenRoute>({ name: 'home' });
  const [lastCategoryId, setLastCategoryId] = useState<CategoryId>('lokenath');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigate = useCallback((nextRoute: ScreenRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectCategory = useCallback(
    (categoryId: CategoryId) => {
      setLastCategoryId(categoryId);
      navigate({ name: 'category', categoryId });
    },
    [navigate]
  );

  const handleSelectSong = useCallback(
    (songId: string, fromScreen: 'home' | 'category' | 'search' | 'favorites') => {
      const song = store.getSongById(songId);
      if (song) {
        setLastCategoryId(song.categoryId);
      }
      navigate({ name: 'lyrics', songId, fromScreen });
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
    if (route.name === 'lyrics') {
      if (route.fromScreen === 'search') {
        navigate({ name: 'search' });
        return;
      }
      if (route.fromScreen === 'favorites') {
        navigate({ name: 'favorites' });
        return;
      }
      if (route.fromScreen === 'category') {
        navigate({ name: 'category', categoryId: lastCategoryId });
        return;
      }
    }
    navigate({ name: 'home' });
  }, [route, lastCategoryId, navigate]);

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
            onClick={() => navigate({ name: 'home' })}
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
              onClick={() => navigate({ name: 'home' })}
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
          />
        )}

        {route.name === 'category' && (
          <CategoryScreen
            category={store.getCategoryById(route.categoryId)}
            allCategories={store.categories}
            songs={store.getSongsByCategory(route.categoryId)}
            isFavorite={store.isFavorite}
            onSelectCategory={handleSelectCategory}
            onSelectSong={(songId) => handleSelectSong(songId, 'category')}
            onToggleFavorite={handleToggleFavorite}
            onBackHome={() => navigate({ name: 'home' })}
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
                handleSelectSong(songId, route.fromScreen ?? 'category')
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
            onBackHome={() => navigate({ name: 'home' })}
          />
        )}

        {route.name === 'favorites' && (
          <FavoritesScreen
            favoriteSongs={store.favoriteSongs}
            getCategoryById={store.getCategoryById}
            onSelectSong={(songId) => handleSelectSong(songId, 'favorites')}
            onToggleFavorite={handleToggleFavorite}
            onExploreHome={() => navigate({ name: 'home' })}
          />
        )}

        {route.name === 'settings' && (
          <SettingsScreen
            database={store.database}
            theme={store.theme}
            onChangeTheme={store.setTheme}
            fontSize={store.lyricsFontSize}
            onChangeFontSize={store.setLyricsFontSize}
            onBackHome={() => navigate({ name: 'home' })}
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
            onClick={() => navigate({ name: 'home' })}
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
