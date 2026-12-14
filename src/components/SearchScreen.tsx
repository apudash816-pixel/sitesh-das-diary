import { useRef, useEffect } from 'react';
import { Search, X, ArrowLeft } from 'lucide-react';
import type { CategoryId, Song, SongCategory } from '../types/diary';
import { toBengaliDigits } from '../hooks/useDiaryStore';
import { SongCard } from './SongCard';

interface SearchScreenProps {
  query: string;
  onQueryChange: (next: string) => void;
  results: Song[];
  categories: SongCategory[];
  getCategoryById: (id: CategoryId) => SongCategory | null;
  isFavorite: (songId: string) => boolean;
  onSelectSong: (songId: string) => void;
  onToggleFavorite: (songId: string) => void;
  onBackHome: () => void;
}

const QUICK_TERMS = [
  'লোকনাথ',
  'ধামাইল',
  'বাঁশি',
  'বিচ্ছেদ',
  'নিমাই',
  'গুরু',
  'পিঞ্জিরা',
  'মা',
];

export function SearchScreen({
  query,
  onQueryChange,
  results,
  getCategoryById,
  isFavorite,
  onSelectSong,
  onToggleFavorite,
  onBackHome,
}: SearchScreenProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const hasQuery = query.trim().length > 0;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#46594D] hover:text-[#113A22] dark:text-[#9EB3A6] dark:hover:text-[#EDE8DC] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>হোম পাতা</span>
        </button>

        <h1 className="mt-2 font-bengali-serif text-3xl font-bold text-[#142219] dark:text-[#EDE8DC]">
          গান অনুসন্ধান
        </h1>
        <p className="mt-1 text-sm text-[#54675B] dark:text-[#9BB0A3]">
          বাংলা গানের শিরোনাম, প্রথম পঙ্‌ক্তি বা বিভাগের নাম লিখে তাৎক্ষণিক অফলাইনে খুঁজুন
        </p>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#5B6E62] dark:text-[#8EA597]"
        />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="গানের শিরোনাম বা পঙ্‌ক্তি লিখুন (যেমন: লোকনাথ, বাঁশি, বিচ্ছেদ)..."
          aria-label="বাংলা গানের শিরোনাম অনুসন্ধান করুন"
          className="w-full min-h-[54px] rounded-2xl border border-[#113A22]/18 bg-white pl-12 pr-12 py-3.5 text-base text-[#142219] placeholder:text-[#76887D] focus:border-[#113A22] focus:outline-none dark:border-white/15 dark:bg-[#14201A] dark:text-[#EDE8DC] dark:placeholder:text-[#7F9689] dark:focus:border-[#52B778]"
        />
        {hasQuery && (
          <button
            type="button"
            onClick={() => {
              onQueryChange('');
              inputRef.current?.focus();
            }}
            aria-label="অনুসন্ধান মুছুন"
            className="absolute right-2 top-1/2 -translate-y-1/2 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#5B6E62] hover:bg-[#FAF6EE] hover:text-[#142219] dark:text-[#96ABA0] dark:hover:bg-[#1C2D24] dark:hover:text-[#EDE8DC]"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Quick Filter Terms when idle */}
      {!hasQuery && (
        <div className="rounded-2xl border border-[#113A22]/12 bg-white p-5 sm:p-6 dark:border-white/10 dark:bg-[#14201A]">
          <p className="text-xs sm:text-sm font-medium text-[#54675B] dark:text-[#9BB0A3]">
            দ্রুত অনুসন্ধান শব্দ
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {QUICK_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => onQueryChange(term)}
                className="min-h-[40px] rounded-xl bg-[#FAF6EE] px-4 py-2 text-sm font-medium text-[#113A22] transition-colors hover:bg-[#EBF1EC] dark:bg-[#1C2D24] dark:text-[#C5D6CC] dark:hover:bg-[#23382D] whitespace-nowrap shrink-0"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Instant Results or Empty State */}
      {hasQuery && (
        <div className="space-y-4">
          <p className="text-sm text-[#54675B] dark:text-[#9BB0A3] tabular-nums">
            মোট {toBengaliDigits(results.length)}টি ফলাফল পাওয়া গেছে
          </p>

          {results.length === 0 ? (
            <div className="rounded-3xl border border-[#113A22]/12 bg-white p-10 text-center dark:border-white/10 dark:bg-[#14201A]">
              <Search className="mx-auto h-10 w-10 text-[#76887D] dark:text-[#7E9487]" />
              <h2 className="mt-4 font-bengali-serif text-xl font-bold text-[#142219] dark:text-[#EDE8DC]">
                কোনো গান পাওয়া যায়নি
              </h2>
              <p className="mt-2 text-sm text-[#54675B] dark:text-[#9BB0A3]">
                “{query.trim()}” শব্দের সাথে মিলে এমন কোনো গানের শিরোনাম অফলাইন ডায়েরিতে নেই।
              </p>
              <button
                type="button"
                onClick={() => {
                  onQueryChange('');
                  inputRef.current?.focus();
                }}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#113A22] px-5 py-2.5 text-sm font-medium text-[#FAF6EE] hover:bg-[#0B2918] dark:bg-[#2F7D4F] dark:hover:bg-[#256740]"
              >
                নতুন করে খুঁজুন
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {results.map((song) => {
                const cat = getCategoryById(song.categoryId);
                return (
                  <SongCard
                    key={song.id}
                    song={song}
                    categoryNameBn={cat?.nameBn}
                    isFavorite={isFavorite(song.id)}
                    onSelect={onSelectSong}
                    onToggleFavorite={onToggleFavorite}
                  />
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
