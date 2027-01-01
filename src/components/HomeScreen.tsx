import { useState } from 'react';
import {
  Search,
  Heart,
  ArrowRight,
  User,
  Share2,
} from 'lucide-react';
import type { CategoryId, LyricistProfile, SongCategory } from '../types/diary';
import { toBengaliDigits } from '../hooks/useDiaryStore';
import { CategoryArtwork } from './CategoryArtwork';
import { shareApp } from '../utils/share';

interface HomeScreenProps {
  lyricist: LyricistProfile;
  categories: SongCategory[];
  totalSongCount: number;
  favoriteCount: number;
  getCategorySongCount: (categoryId: CategoryId) => number;
  onSelectCategory: (categoryId: CategoryId) => void;
  onOpenSearch: () => void;
  onOpenFavorites: () => void;
  onOpenSettings: () => void;
  onNotify?: (message: string) => void;
}

export function HomeScreen({
  lyricist,
  categories,
  totalSongCount,
  favoriteCount,
  getCategorySongCount,
  onSelectCategory,
  onOpenSearch,
  onOpenFavorites,
  onOpenSettings,
  onNotify,
}: HomeScreenProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);

  const handleShareApp = async () => {
    const result = await shareApp();
    if (result === 'shared') {
      onNotify?.('অ্যাপের ডাউনলোড লিংক শেয়ার করা হয়েছে');
    } else if (result === 'copied') {
      onNotify?.('অ্যাপের ডাউনলোড লিংক ক্লিপবোর্ডে কপি হয়েছে');
    } else if (result === 'failed') {
      onNotify?.('এই ডিভাইসে শেয়ার সুবিধা উপলব্ধ নয়');
    }
  };

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* Hero: Lyricist Portrait & Biography */}
      <section
        aria-label="গীতিকার পরিচিতি"
        className="rounded-3xl border border-[#113A22]/12 bg-white p-6 sm:p-8 lg:p-10 dark:border-white/10 dark:bg-[#14201A]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Portrait Emblem */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-44 h-44 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-full bg-[#FAF6EE] dark:bg-[#0D1511] p-2 border border-[#113A22]/15 dark:border-white/10 flex items-center justify-center overflow-hidden">
              {!portraitFailed ? (
                <img
                  src={lyricist.portraitPath}
                  alt={`${lyricist.nameBn} (${lyricist.nameEn}) — গীতিকার প্রতিকৃতি`}
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[#113A22] text-[#FAF6EE] p-4 text-center">
                  <User className="h-14 w-14 mb-2 opacity-90" />
                  <span className="font-bengali-serif text-lg font-semibold">
                    {lyricist.nameBn}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Lyricist Name, Bio & Quick Actions */}
          <div className="lg:col-span-8 text-center lg:text-left space-y-4">
            <p className="text-xs sm:text-sm font-medium text-[#A81B18] dark:text-[#F07D79]">
              {lyricist.titleBn}
            </p>

            <div>
              <h1 className="font-bengali-serif text-2xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#142219] dark:text-[#EDE8DC]">
                {lyricist.nameBn}
              </h1>
              {lyricist.lifespanBn && (
                <div className="mt-2.5 flex justify-center lg:justify-start">
                  <p className="inline-flex items-center rounded-full border border-[#1B4332]/20 bg-[#FAF6EE] px-4 py-1 text-[15px] sm:text-base font-semibold tracking-wide text-[#1B4332] shadow-xs dark:border-[#8CE0AA]/25 dark:bg-[#1A2B22] dark:text-[#D3EFE0] tabular-nums">
                    {lyricist.lifespanBn}
                  </p>
                </div>
              )}
            </div>

            <p className="max-w-2xl mx-auto lg:mx-0 text-sm sm:text-base leading-relaxed text-[#2F4035] dark:text-[#CFD9D2]">
              {lyricist.shortBioBn}
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#586B5E] dark:text-[#96ABA0] tabular-nums">
              <span>{toBengaliDigits(categories.length)}টি বিভাগ</span>
              <span aria-hidden="true">·</span>
              <span>{toBengaliDigits(totalSongCount)}টি মূল গান</span>
              <span aria-hidden="true">·</span>
              <span>প্রিয় গান {toBengaliDigits(favoriteCount)}টি</span>
              <span aria-hidden="true">·</span>
              <span>সম্পূর্ণ অফলাইন</span>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={onOpenSearch}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#113A22] px-5 py-2.5 text-sm font-medium text-[#FAF6EE] transition-colors hover:bg-[#0B2918] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#113A22] dark:bg-[#2F7D4F] dark:text-white dark:hover:bg-[#256740] whitespace-nowrap shrink-0"
              >
                <Search className="h-4 w-4" />
                <span>গান অনুসন্ধান করুন</span>
              </button>

              <button
                type="button"
                onClick={onOpenFavorites}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#113A22]/20 bg-[#FAF6EE] px-5 py-2.5 text-sm font-medium text-[#113A22] transition-colors hover:bg-[#EBF1EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#113A22] dark:border-white/15 dark:bg-[#1C2D24] dark:text-[#EDE8DC] dark:hover:bg-[#23382D] whitespace-nowrap shrink-0"
              >
                <Heart className="h-4 w-4 text-[#A81B18] dark:text-[#F06C68]" />
                <span>প্রিয় তালিকা ({toBengaliDigits(favoriteCount)})</span>
              </button>

              <button
                type="button"
                onClick={onOpenSettings}
                className="inline-flex min-h-[46px] items-center justify-center px-3 py-2 text-sm font-medium text-[#4F6155] underline-offset-4 hover:text-[#113A22] hover:underline dark:text-[#9BB0A3] dark:hover:text-[#EDE8DC] whitespace-nowrap shrink-0"
              >
                শিল্পী পরিচিতি ও শ্রদ্ধাঞ্জলি
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Song Categories Section */}
      <section aria-labelledby="categories-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2
              id="categories-heading"
              className="font-bengali-serif text-2xl sm:text-3xl font-bold text-[#142219] dark:text-[#EDE8DC]"
            >
              গানের বিভাগসমূহ
            </h2>
            <p className="mt-1 text-sm text-[#54675B] dark:text-[#96ABA0]">
              পছন্দের ধারা নির্বাচন করে গীতিকথা পড়ুন
            </p>
          </div>
          <p className="text-xs sm:text-sm text-[#617467] dark:text-[#8EA396] tabular-nums">
            মোট {toBengaliDigits(categories.length)}টি বিভাগ · {toBengaliDigits(totalSongCount)}টি গীতিকথা
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {categories.map((category) => {
            const count = getCategorySongCount(category.id);

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className="group cursor-pointer flex flex-col overflow-hidden rounded-2xl border border-[#113A22]/12 bg-white text-left transition-all duration-150 hover:border-[#1B4332]/40 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:border-white/10 dark:bg-[#14201A] dark:hover:border-[#2F7D4F]/60 dark:focus-visible:outline-[#52B778]"
              >
                <CategoryArtwork
                  categoryId={category.id}
                  titleBn={category.nameBn}
                  className="aspect-[4/3] w-full border-b border-[#113A22]/10 dark:border-white/10"
                />

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#617467] dark:text-[#8EA396]">
                      <span className="truncate">{category.nameEn}</span>
                      <span className="font-medium tabular-nums shrink-0 text-[#113A22] dark:text-[#A3D9B5]">
                        {toBengaliDigits(count)}টি গান
                      </span>
                    </div>

                    <h3 className="mt-2 font-bengali-serif text-lg sm:text-xl font-bold leading-snug text-[#142219] group-hover:text-[#1B4332] dark:text-[#EDE8DC] dark:group-hover:text-[#A3D9B5] transition-colors">
                      {category.nameBn}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#425348] dark:text-[#BAC8BF] line-clamp-2">
                      {category.descriptionBn}
                    </p>
                  </div>

                  <div className="mt-4 flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#1B4332] px-4 py-2.5 text-sm font-semibold text-[#FAF6EE] shadow-sm transition-all duration-200 group-hover:bg-[#113A22] group-hover:shadow group-active:scale-[0.98] dark:bg-[#2F7D4F] dark:text-white dark:group-hover:bg-[#256740]">
                    <span>গানের তালিকা দেখুন</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1.5"
                      strokeWidth={2.2}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Home Footer Share CTA */}
      <section className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-[#113A22]/12 bg-white px-6 py-6 text-center dark:border-white/10 dark:bg-[#14201A]">
        <p className="text-sm text-[#425348] dark:text-[#BAC8BF]">
          বন্ধু ও স্বজনদের সাথে সিতেশ দাশের {toBengaliDigits(totalSongCount)}টি গানের অফলাইন সংকলনটি ভাগ করে নিন
        </p>
        <button
          type="button"
          onClick={handleShareApp}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border-[1.5px] border-[#1a3c2f] bg-[#FAF6EE] px-6 py-2.5 text-sm font-semibold text-[#1a3c2f] shadow-sm transition-all duration-150 hover:bg-[#EBF1EC] active:scale-95 active:bg-[#1a3c2f] active:text-[#FAF6EE] dark:border-[#8CE0AA]/60 dark:bg-[#1A2B22] dark:text-[#D3EFE0] dark:hover:bg-[#23382D] dark:active:bg-[#2F7D4F] dark:active:text-white"
        >
          <Share2 className="h-4 w-4 shrink-0" />
          <span>অ্যাপ শেয়ার করুন</span>
        </button>
      </section>
    </div>
  );
}
