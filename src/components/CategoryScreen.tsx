import { ArrowLeft, BookOpen } from 'lucide-react';
import type { CategoryId, Song, SongCategory } from '../types/diary';
import { toBengaliDigits } from '../hooks/useDiaryStore';
import { SongCard } from './SongCard';
import { CategoryArtwork } from './CategoryArtwork';

interface CategoryScreenProps {
  category: SongCategory | null;
  allCategories: SongCategory[];
  songs: Song[];
  isFavorite: (songId: string) => boolean;
  onSelectCategory: (categoryId: CategoryId) => void;
  onSelectSong: (songId: string) => void;
  onToggleFavorite: (songId: string) => void;
  onBackHome: () => void;
}

export function CategoryScreen({
  category,
  allCategories,
  songs,
  isFavorite,
  onSelectCategory,
  onSelectSong,
  onToggleFavorite,
  onBackHome,
}: CategoryScreenProps) {
  if (!category) {
    return (
      <div className="rounded-3xl border border-[#113A22]/12 bg-white p-8 text-center dark:border-white/10 dark:bg-[#14201A]">
        <BookOpen className="mx-auto h-10 w-10 text-[#66786C] dark:text-[#8FA597]" />
        <h1 className="mt-4 font-bengali-serif text-2xl font-bold text-[#142219] dark:text-[#EDE8DC]">
          বিভাগটি খুঁজে পাওয়া যায়নি
        </h1>
        <p className="mt-2 text-sm text-[#54675B] dark:text-[#9BB0A3]">
          অনুগ্রহ করে মূল পাতায় ফিরে গিয়ে একটি বৈধ গানের বিভাগ নির্বাচন করুন।
        </p>
        <button
          type="button"
          onClick={onBackHome}
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#113A22] px-5 py-2.5 text-sm font-medium text-[#FAF6EE] hover:bg-[#0B2918] dark:bg-[#2F7D4F] dark:hover:bg-[#256740]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>হোম পাতায় ফিরুন</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header & Back link */}
      <div className="space-y-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#46594D] hover:text-[#113A22] dark:text-[#9EB3A6] dark:hover:text-[#EDE8DC] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>সকল বিভাগ</span>
        </button>

        <div className="rounded-3xl border border-[#113A22]/12 bg-white p-5 sm:p-7 dark:border-white/10 dark:bg-[#14201A]">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-center">
            <div className="sm:col-span-4">
              <CategoryArtwork
                key={category.id}
                categoryId={category.id}
                titleBn={category.nameBn}
                className="aspect-[4/3] w-full rounded-2xl border border-[#113A22]/12 dark:border-white/10"
              />
            </div>

            <div className="sm:col-span-8">
              <p className="text-xs sm:text-sm text-[#617467] dark:text-[#96ABA0] tabular-nums">
                {category.nameEn} · মোট {toBengaliDigits(songs.length)}টি গান
              </p>
              <h1 className="mt-1 font-bengali-serif text-2xl sm:text-4xl font-bold text-[#142219] dark:text-[#EDE8DC]">
                {category.nameBn}
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#46584C] dark:text-[#BAC8BF]">
                {category.descriptionBn}
              </p>
            </div>
          </div>

          {/* Interactive category filter switcher */}
          <div
            role="tablist"
            aria-label="গানের বিভাগ পরিবর্তন করুন"
            className="mt-6 flex items-center gap-1.5 overflow-x-auto pb-1"
          >
            {allCategories.map((cat) => {
              const active = cat.id === category.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#113A22] text-[#FAF6EE] dark:bg-[#2F7D4F] dark:text-white'
                      : 'bg-[#FAF6EE] text-[#3F5146] hover:bg-[#EBF1EC] dark:bg-[#1C2D24] dark:text-[#B5C6BC] dark:hover:bg-[#23382D]'
                  }`}
                >
                  {cat.nameBn}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Song List */}
      {songs.length === 0 ? (
        <div className="rounded-2xl border border-[#113A22]/12 bg-white p-10 text-center dark:border-white/10 dark:bg-[#14201A]">
          <p className="font-bengali-serif text-xl font-semibold text-[#142219] dark:text-[#EDE8DC]">
            এই বিভাগে এখনো কোনো গান যুক্ত হয়নি
          </p>
          <p className="mt-2 text-sm text-[#54675B] dark:text-[#9BB0A3]">
            অনুমোদিত গীতিকথা যুক্ত হলে সেগুলো এখানে প্রদর্শিত হবে।
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {songs.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              isFavorite={isFavorite(song.id)}
              onSelect={onSelectSong}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
