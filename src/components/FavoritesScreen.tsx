import { Heart, ArrowLeft, BookOpen } from 'lucide-react';
import type { CategoryId, Song, SongCategory } from '../types/diary';
import { toBengaliDigits } from '../hooks/useDiaryStore';
import { SongCard } from './SongCard';

interface FavoritesScreenProps {
  favoriteSongs: Song[];
  getCategoryById: (id: CategoryId) => SongCategory | null;
  onSelectSong: (songId: string) => void;
  onToggleFavorite: (songId: string) => void;
  onExploreHome: () => void;
}

export function FavoritesScreen({
  favoriteSongs,
  getCategoryById,
  onSelectSong,
  onToggleFavorite,
  onExploreHome,
}: FavoritesScreenProps) {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <button
          type="button"
          onClick={onExploreHome}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#46594D] hover:text-[#113A22] dark:text-[#9EB3A6] dark:hover:text-[#EDE8DC] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>হোম পাতা</span>
        </button>

        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="font-bengali-serif text-3xl font-bold text-[#142219] dark:text-[#EDE8DC]">
            প্রিয় গানের তালিকা
          </h1>
          <span className="text-sm text-[#54675B] dark:text-[#9BB0A3] tabular-nums">
            মোট {toBengaliDigits(favoriteSongs.length)}টি সংরক্ষিত
          </span>
        </div>
        <p className="mt-1 text-sm text-[#54675B] dark:text-[#9BB0A3]">
          আপনার নির্বাচিত প্রিয় গানগুলো ডিভাইসে স্থায়ীভাবে সংরক্ষিত থাকে
        </p>
      </div>

      {favoriteSongs.length === 0 ? (
        <div className="rounded-3xl border border-[#113A22]/12 bg-white p-10 text-center dark:border-white/10 dark:bg-[#14201A]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FAF6EE] text-[#A81B18] dark:bg-[#1C2D24] dark:text-[#F06C68]">
            <Heart className="h-7 w-7" />
          </div>
          <h2 className="mt-5 font-bengali-serif text-xl sm:text-2xl font-bold text-[#142219] dark:text-[#EDE8DC]">
            এখনো কোনো প্রিয় গান সংরক্ষণ করা হয়নি
          </h2>
          <p className="mt-2 max-w-md mx-auto text-sm leading-relaxed text-[#54675B] dark:text-[#9BB0A3]">
            যেকোনো গানের পাশে থাকা হৃদয় আইকনে চাপ দিয়ে প্রিয় তালিকায় যুক্ত করুন। অ্যাপ বন্ধ করে পুনরায় চালু করলেও তালিকাটি সংরক্ষিত থাকবে।
          </p>
          <button
            type="button"
            onClick={onExploreHome}
            className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#113A22] px-5 py-2.5 text-sm font-medium text-[#FAF6EE] hover:bg-[#0B2918] dark:bg-[#2F7D4F] dark:hover:bg-[#256740]"
          >
            <BookOpen className="h-4 w-4" />
            <span>গানের বিভাগসমূহ দেখুন</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {favoriteSongs.map((song) => {
            const cat = getCategoryById(song.categoryId);
            return (
              <SongCard
                key={song.id}
                song={song}
                categoryNameBn={cat?.nameBn}
                isFavorite={true}
                onSelect={onSelectSong}
                onToggleFavorite={onToggleFavorite}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
