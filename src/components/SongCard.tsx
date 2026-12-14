import { Heart, ChevronRight } from 'lucide-react';
import type { Song } from '../types/diary';

interface SongCardProps {
  song: Song;
  categoryNameBn?: string;
  isFavorite: boolean;
  onSelect: (songId: string) => void;
  onToggleFavorite: (songId: string) => void;
}

export function SongCard({
  song,
  categoryNameBn,
  isFavorite,
  onSelect,
  onToggleFavorite,
}: SongCardProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(song.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(song.id);
        }
      }}
      className="group relative flex items-center justify-between gap-4 rounded-2xl border border-[#113A22]/12 bg-white p-4 sm:p-5 text-left transition-all duration-150 hover:border-[#113A22]/30 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#113A22] dark:border-white/10 dark:bg-[#14201A] dark:hover:border-[#2F7D4F]/50 dark:focus-visible:outline-[#52B778] cursor-pointer"
    >
      <div className="flex items-start gap-4 min-w-0 flex-1">
        <span
          aria-hidden="true"
          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FAF6EE] text-sm font-semibold tabular-nums text-[#113A22] dark:bg-[#1C2D24] dark:text-[#A3D9B5]"
        >
          {song.serialBn}
        </span>

        <div className="min-w-0 flex-1">
          <h3 className="font-bengali-serif text-base sm:text-lg font-semibold leading-snug text-[#142219] group-hover:text-[#113A22] dark:text-[#EDE8DC] dark:group-hover:text-[#A3D9B5] transition-colors">
            {song.titleBn}
          </h3>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm text-[#4F6155] dark:text-[#9BB0A3]">
            <span>{song.lyricistNameBn}</span>
            {categoryNameBn && (
              <>
                <span aria-hidden="true">·</span>
                <span>{categoryNameBn}</span>
              </>
            )}
            {song.isSamplePlaceholder && (
              <>
                <span aria-hidden="true">·</span>
                <span>নমুনা সংকলন</span>
              </>
            )}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(song.id);
          }}
          aria-label={isFavorite ? 'প্রিয় তালিকা থেকে সরান' : 'প্রিয় তালিকায় যুক্ত করুন'}
          aria-pressed={isFavorite}
          className={`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#113A22] dark:focus-visible:outline-[#52B778] ${
            isFavorite
              ? 'text-[#A81B18] bg-[#A81B18]/8 hover:bg-[#A81B18]/14 dark:text-[#F06C68] dark:bg-[#A81B18]/20'
              : 'text-[#66786C] hover:bg-[#FAF6EE] hover:text-[#113A22] dark:text-[#8CA396] dark:hover:bg-[#1C2D24] dark:hover:text-[#EDE8DC]'
          }`}
        >
          <Heart
            className="h-5 w-5"
            fill={isFavorite ? 'currentColor' : 'none'}
            strokeWidth={1.9}
          />
        </button>

        <span
          aria-hidden="true"
          className="hidden sm:flex h-9 w-9 items-center justify-center text-[#788A7E] group-hover:translate-x-0.5 group-hover:text-[#113A22] dark:text-[#7D9486] dark:group-hover:text-[#A3D9B5] transition-transform"
        >
          <ChevronRight className="h-5 w-5" />
        </span>
      </div>
    </div>
  );
}
