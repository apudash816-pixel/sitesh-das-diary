import { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Heart,
  Copy,
  Check,
  Share2,
  Minus,
  Plus,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  AlignCenter,
  AlignLeft,
} from 'lucide-react';
import type { Song, SongCategory } from '../types/diary';
import {
  DEFAULT_LYRICS_FONT_SIZE,
  MAX_LYRICS_FONT_SIZE,
  MIN_LYRICS_FONT_SIZE,
  toBengaliDigits,
} from '../hooks/useDiaryStore';

interface LyricsScreenProps {
  song: Song | null;
  category: SongCategory | null;
  siblingSongs: Song[];
  isFavorite: boolean;
  fontSize: number;
  onChangeFontSize: (nextSize: number) => void;
  onToggleFavorite: (songId: string) => void;
  onSelectSong: (songId: string) => void;
  onBack: () => void;
  onNotify: (message: string) => void;
}

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function CornerFlourish({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 26 26"
      fill="none"
      className={`pointer-events-none text-[#9B7A3B]/45 dark:text-[#C5A467]/35 ${className}`}
    >
      <path
        d="M2 24V6C2 3.79086 3.79086 2 6 2H24"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="6" cy="6" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function LyricsScreen({
  song,
  category,
  siblingSongs,
  isFavorite,
  fontSize,
  onChangeFontSize,
  onToggleFavorite,
  onSelectSong,
  onBack,
  onNotify,
}: LyricsScreenProps) {
  const [copied, setCopied] = useState(false);
  const [isCentered, setIsCentered] = useState(true);

  const stanzas = useMemo(() => {
    if (!song?.lyricsBn.trim()) return [];
    return song.lyricsBn
      .replace(/\r\n/g, '\n')
      .split(/\n{2,}/)
      .map((block) =>
        block
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean)
          .join('\n')
      )
      .filter(Boolean);
  }, [song]);

  if (!song) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#113A22]/12 bg-white p-8 text-center dark:border-white/10 dark:bg-[#14201A]">
        <h1 className="font-bengali-serif text-2xl font-bold text-[#142219] dark:text-[#EDE8DC]">
          গানটি খুঁজে পাওয়া যায়নি
        </h1>
        <p className="mt-2 text-sm text-[#54675B] dark:text-[#9BB0A3]">
          নির্বাচিত গানটির তথ্য স্থানীয় ডেটাবেসে পাওয়া যায়নি।
        </p>
        <button
          type="button"
          onClick={onBack}
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#113A22] px-5 py-2.5 text-sm font-medium text-[#FAF6EE] hover:bg-[#0B2918] dark:bg-[#2F7D4F] dark:hover:bg-[#256740]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>ফিরে যান</span>
        </button>
      </div>
    );
  }

  const currentIndex = siblingSongs.findIndex((s) => s.id === song.id);
  const prevSong = currentIndex > 0 ? siblingSongs[currentIndex - 1] : null;
  const nextSong =
    currentIndex >= 0 && currentIndex < siblingSongs.length - 1
      ? siblingSongs[currentIndex + 1]
      : null;

  const formattedShareText = [
    song.titleBn,
    `গীতিকার: ${song.lyricistNameBn}`,
    category ? `বিভাগ: ${category.nameBn}` : '',
    '',
    song.lyricsBn.trim() || 'গীতিকথা এখনো যুক্ত হয়নি।',
    '',
    '— সিতেশ দাশ ডায়েরি',
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n');

  const handleCopy = async () => {
    const ok = await copyTextSafe(formattedShareText);
    if (ok) {
      setCopied(true);
      onNotify('গীতিকথা কপি করা হয়েছে');
      window.setTimeout(() => setCopied(false), 2000);
    } else {
      onNotify('কপি করা যায়নি — অনুগ্রহ করে পুনরায় চেষ্টা করুন');
    }
  };

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${song.titleBn} — ${song.lyricistNameBn}`,
          text: formattedShareText,
        });
        onNotify('গীতিকথা শেয়ার করা হয়েছে');
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
      }
    }

    const ok = await copyTextSafe(formattedShareText);
    if (ok) {
      onNotify('শেয়ারের জন্য গীতিকথা ক্লিপবোর্ডে কপি করা হয়েছে');
    } else {
      onNotify('এই ব্রাউজারে শেয়ার সুবিধা উপলব্ধ নয়');
    }
  };

  return (
    <article className="mx-auto max-w-3xl space-y-3">
      {/* Single Compact Combined Control Strip (Back + Font + Align + Copy + Share + Favorite) */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#113A22]/12 bg-white/95 px-2.5 py-1.5 backdrop-blur-sm dark:border-white/10 dark:bg-[#14201A]/95">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onBack}
            aria-label="ফিরে যান"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-2.5 text-xs sm:text-sm font-medium text-[#34473B] hover:bg-[#FAF6EE] hover:text-[#113A22] dark:text-[#A9BDB1] dark:hover:bg-[#1C2D24] dark:hover:text-[#EDE8DC] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">ফিরে যান</span>
          </button>

          <span
            aria-hidden="true"
            className="h-5 w-px bg-[#113A22]/12 dark:bg-white/12 mx-0.5"
          />

          <button
            type="button"
            onClick={() => onChangeFontSize(fontSize - 1)}
            disabled={fontSize <= MIN_LYRICS_FONT_SIZE}
            aria-label="ফন্ট ছোট করুন"
            className="flex min-h-[42px] min-w-[40px] items-center justify-center rounded-xl text-[#142219] transition-colors hover:bg-[#FAF6EE] disabled:opacity-35 dark:text-[#EDE8DC] dark:hover:bg-[#1C2D24]"
          >
            <Minus className="h-4 w-4" />
          </button>

          <span className="min-w-[38px] text-center text-xs font-semibold tabular-nums text-[#2E4035] dark:text-[#C5D2C9]">
            {toBengaliDigits(fontSize)}
          </span>

          <button
            type="button"
            onClick={() => onChangeFontSize(fontSize + 1)}
            disabled={fontSize >= MAX_LYRICS_FONT_SIZE}
            aria-label="ফন্ট বড় করুন"
            className="flex min-h-[42px] min-w-[40px] items-center justify-center rounded-xl text-[#142219] transition-colors hover:bg-[#FAF6EE] disabled:opacity-35 dark:text-[#EDE8DC] dark:hover:bg-[#1C2D24]"
          >
            <Plus className="h-4 w-4" />
          </button>

          {fontSize !== DEFAULT_LYRICS_FONT_SIZE && (
            <button
              type="button"
              onClick={() => onChangeFontSize(DEFAULT_LYRICS_FONT_SIZE)}
              aria-label="সাধারণ ফন্ট আকার"
              title="সাধারণ আকার"
              className="flex min-h-[42px] min-w-[40px] items-center justify-center rounded-xl text-[#596D60] hover:bg-[#FAF6EE] hover:text-[#113A22] dark:text-[#96ABA0] dark:hover:bg-[#1C2D24]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsCentered((prev) => !prev)}
            aria-label={isCentered ? 'বাম দিক থেকে সাজান' : 'সেন্টারে সাজান'}
            title={isCentered ? 'বাম বিন্যাস' : 'সেন্টার বিন্যাস'}
            className="flex min-h-[42px] min-w-[40px] items-center justify-center rounded-xl text-[#4D6154] hover:bg-[#FAF6EE] hover:text-[#113A22] dark:text-[#96ABA0] dark:hover:bg-[#1C2D24]"
          >
            {isCentered ? (
              <AlignCenter className="h-4 w-4" />
            ) : (
              <AlignLeft className="h-4 w-4" />
            )}
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopy}
            aria-label="গীতিকথা কপি করুন"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#113A22]/12 bg-[#FAF6EE] px-3 py-1.5 text-xs sm:text-sm font-medium text-[#142219] transition-colors hover:bg-[#EBF1EC] dark:border-white/10 dark:bg-[#1C2D24] dark:text-[#EDE8DC] dark:hover:bg-[#23382D] whitespace-nowrap shrink-0"
          >
            {copied ? (
              <Check className="h-4 w-4 text-[#113A22] dark:text-[#6EE09B]" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            <span className="hidden xs:inline sm:inline">{copied ? 'কপি হয়েছে' : 'কপি'}</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            aria-label="গীতিকথা শেয়ার করুন"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#113A22]/12 bg-[#FAF6EE] px-3 py-1.5 text-xs sm:text-sm font-medium text-[#142219] transition-colors hover:bg-[#EBF1EC] dark:border-white/10 dark:bg-[#1C2D24] dark:text-[#EDE8DC] dark:hover:bg-[#23382D] whitespace-nowrap shrink-0"
          >
            <Share2 className="h-4 w-4" />
            <span className="hidden sm:inline">শেয়ার</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(song.id)}
            aria-pressed={isFavorite}
            aria-label={isFavorite ? 'প্রিয় তালিকা থেকে সরান' : 'প্রিয় তালিকায় সংরক্ষণ করুন'}
            className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              isFavorite
                ? 'bg-[#A81B18] text-white hover:bg-[#8C1512]'
                : 'border border-[#113A22]/12 bg-[#FAF6EE] text-[#142219] hover:bg-[#EBF1EC] dark:border-white/10 dark:bg-[#1C2D24] dark:text-[#EDE8DC] dark:hover:bg-[#23382D]'
            }`}
          >
            <Heart
              className="h-4 w-4"
              fill={isFavorite ? 'currentColor' : 'none'}
            />
            <span className="hidden sm:inline">{isFavorite ? 'প্রিয়' : 'সংরক্ষণ'}</span>
          </button>
        </div>
      </div>

      {/* Main Manuscript Folio — Compact Header + Uniform Warm Cream Stanza Cards */}
      <div className="relative overflow-hidden rounded-3xl border border-[#113A22]/15 bg-[#FFFDF9] p-2.5 sm:p-4 dark:border-[#C5A467]/20 dark:bg-[#121D17]">
        <div className="relative rounded-[20px] border border-[#9B7A3B]/25 px-3.5 py-4 sm:px-7 sm:py-6 dark:border-[#C5A467]/20">
          <CornerFlourish className="absolute top-2.5 left-2.5" />
          <CornerFlourish className="absolute top-2.5 right-2.5 rotate-90" />
          <CornerFlourish className="absolute bottom-2.5 left-2.5 -rotate-90" />
          <CornerFlourish className="absolute bottom-2.5 right-2.5 rotate-180" />

          {/* Compact Centered Song Title Header so Full Lyrics Fit Immediately */}
          <header className="text-center max-w-2xl mx-auto pb-3.5 mb-3.5 border-b border-[#9B7A3B]/20 dark:border-[#C5A467]/18">
            <p className="text-xs font-medium text-[#A81B18] dark:text-[#F07D79] tabular-nums">
              {category ? `${category.nameBn} · ` : ''}
              গীতিকার: {song.lyricistNameBn}
              {currentIndex >= 0 && siblingSongs.length > 0
                ? ` · ${toBengaliDigits(currentIndex + 1)}/${toBengaliDigits(siblingSongs.length)}`
                : ''}
            </p>

            <h1 className="mt-1 font-bengali-serif text-xl sm:text-2xl lg:text-3xl font-bold leading-snug tracking-tight text-[#113A22] dark:text-[#F4EFE4]">
              {song.titleBn}
            </h1>
          </header>

          {/* Every Stanza Styled Identically with the Warm Parchment-Cream Card & Centered Forest Ink */}
          <div className="mx-auto max-w-2xl">
            {stanzas.length > 0 ? (
              <div className="space-y-2.5">
                {stanzas.map((stanza, index) => (
                  <div
                    key={`${song.id}-stanza-${index}`}
                    className={`lyrics-body rounded-2xl border border-[#9B7A3B]/24 bg-[#FAF4E7]/92 px-4 py-3.5 sm:px-7 sm:py-4 font-semibold text-[#113A22] transition-colors dark:border-[#C5A467]/22 dark:bg-[#192820]/95 dark:text-[#F3ECE0] ${
                      isCentered ? 'text-center' : 'text-left'
                    }`}
                    style={{
                      fontSize: `${fontSize}px`,
                      lineHeight: 1.65,
                    }}
                  >
                    {stanza}
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-10 text-center text-[#586B5E] dark:text-[#96ABA0]">
                এই গানের গীতিকথা এখনো যুক্ত করা হয়নি।
              </div>
            )}
          </div>

          {/* Compact Centered Collector Emblem Footer */}
          <footer className="mt-5 pt-4 border-t border-[#9B7A3B]/20 dark:border-[#C5A467]/18 flex items-center justify-center gap-3 text-left">
            <img
              src="/assets/aistudio/Sitesh_Das_official_4c248785.png"
              alt={song.lyricistNameBn}
              referrerPolicy="no-referrer"
              className="h-9 w-9 rounded-full object-contain bg-[#FAF6EE] p-0.5 border border-[#113A22]/15 dark:bg-[#0D1511] dark:border-white/10 shrink-0"
            />
            <div>
              <p className="font-bengali-serif text-sm font-semibold text-[#113A22] dark:text-[#EDE8DC]">
                {song.lyricistNameBn}
              </p>
              <p className="text-[11px] text-[#617467] dark:text-[#92A79A]">
                সিতেশ দাশ ডায়েরি · অনুমোদিত অফলাইন সংকলন
              </p>
            </div>
          </footer>
        </div>
      </div>

      {/* Sibling Song Navigation */}
      {(prevSong || nextSong) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {prevSong ? (
            <button
              type="button"
              onClick={() => onSelectSong(prevSong.id)}
              className="flex min-h-[54px] items-center gap-3 rounded-2xl border border-[#113A22]/12 bg-white px-4 py-3 text-left transition-colors hover:border-[#113A22]/35 dark:border-white/10 dark:bg-[#14201A] dark:hover:border-[#2F7D4F]/50"
            >
              <ChevronLeft className="h-5 w-5 shrink-0 text-[#113A22] dark:text-[#A3D9B5]" />
              <div className="min-w-0">
                <span className="block text-[11px] text-[#617467] dark:text-[#96ABA0]">
                  পূর্ববর্তী গান
                </span>
                <span className="block truncate font-bengali-serif text-sm font-semibold text-[#142219] dark:text-[#EDE8DC]">
                  {prevSong.titleBn}
                </span>
              </div>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextSong && (
            <button
              type="button"
              onClick={() => onSelectSong(nextSong.id)}
              className="flex min-h-[54px] items-center justify-end gap-3 rounded-2xl border border-[#113A22]/12 bg-white px-4 py-3 text-right transition-colors hover:border-[#113A22]/35 dark:border-white/10 dark:bg-[#14201A] dark:hover:border-[#2F7D4F]/50"
            >
              <div className="min-w-0">
                <span className="block text-[11px] text-[#617467] dark:text-[#96ABA0]">
                  পরবর্তী গান
                </span>
                <span className="block truncate font-bengali-serif text-sm font-semibold text-[#142219] dark:text-[#EDE8DC]">
                  {nextSong.titleBn}
                </span>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-[#113A22] dark:text-[#A3D9B5]" />
            </button>
          )}
        </div>
      )}
    </article>
  );
}
