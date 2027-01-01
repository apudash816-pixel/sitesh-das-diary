import { useState } from 'react';
import {
  Sun,
  Moon,
  Minus,
  Plus,
  RotateCcw,
  User,
  BookMarked,
  ShieldCheck,
  Phone,
  Copy,
  Check,
  Share2,
} from 'lucide-react';
import type { DiaryDatabase, ThemeMode } from '../types/diary';
import {
  DEFAULT_LYRICS_FONT_SIZE,
  MAX_LYRICS_FONT_SIZE,
  MIN_LYRICS_FONT_SIZE,
  toBengaliDigits,
} from '../hooks/useDiaryStore';
import { PWAInstallButton } from './PWAInstallButton';
import { BackButton } from './BackButton';
import { shareApp } from '../utils/share';

interface SettingsScreenProps {
  database: DiaryDatabase;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  fontSize: number;
  onChangeFontSize: (size: number) => void;
  onBackHome: () => void;
  onNotify?: (message: string) => void;
}

const FONT_PRESETS = [
  { label: 'ছোট', size: 16 },
  { label: 'মাঝারি', size: 20 },
  { label: 'বড়', size: 24 },
  { label: 'অতি বড়', size: 28 },
] as const;

export function SettingsScreen({
  database,
  theme,
  onChangeTheme,
  fontSize,
  onChangeFontSize,
  onBackHome,
  onNotify,
}: SettingsScreenProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const { lyricist, contact } = database;

  const handleCopyPhone = async () => {
    if (!contact) return;
    try {
      await navigator.clipboard.writeText(contact.whatsappNumber);
      setCopiedPhone(true);
      onNotify?.('অফিসিয়াল হোয়াটসঅ্যাপ নাম্বার কপি হয়েছে');
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      onNotify?.(`হোয়াটসঅ্যাপ নাম্বার: ${contact.whatsappDisplayBn}`);
    }
  };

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
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="space-y-3">
        <div>
          <BackButton onClick={onBackHome} label="হোম পাতা" />
        </div>

        <h1 className="font-bengali-serif text-3xl font-bold text-[#142219] dark:text-[#EDE8DC]">
          সেটিংস ও পরিচিতি
        </h1>
        <p className="mt-1 text-sm text-[#54675B] dark:text-[#9BB0A3]">
          থিম, বাংলা ফন্টের আকার, গীতিকার পরিচিতি ও অফিসিয়াল যোগাযোগ
        </p>
      </div>

      {/* PWA In-App Install Card (auto-hidden when already installed in standalone mode) */}
      <PWAInstallButton
        variant="card"
        onInstalled={() => onNotify?.('সিতেশ দাশ ডায়েরি সফলভাবে ইনস্টল হয়েছে')}
      />

      {/* Theme Mode */}
      <section className="rounded-3xl border border-[#113A22]/12 bg-white p-6 sm:p-7 dark:border-white/10 dark:bg-[#14201A]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-bengali-serif text-xl font-bold text-[#142219] dark:text-[#EDE8DC]">
              প্রদর্শন থিম
            </h2>
            <p className="mt-1 text-sm text-[#54675B] dark:text-[#9BB0A3]">
              দিন ও রাতের আরামদায়ক পাঠের জন্য লাইট বা ডার্ক মোড বেছে নিন
            </p>
          </div>

          <div
            role="group"
            aria-label="থিম নির্বাচন"
            className="inline-flex max-w-full flex-wrap rounded-xl bg-[#FAF6EE] p-1 border border-[#113A22]/10 dark:bg-[#0D1511] dark:border-white/10 shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeTheme('light')}
              aria-pressed={theme === 'light'}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                theme === 'light'
                  ? 'bg-[#113A22] text-[#FAF6EE]'
                  : 'text-[#4B5E52] hover:text-[#142219] dark:text-[#9BB0A3] dark:hover:text-[#EDE8DC]'
              }`}
            >
              <Sun className="h-4 w-4" />
              <span>লাইট মোড</span>
            </button>

            <button
              type="button"
              onClick={() => onChangeTheme('dark')}
              aria-pressed={theme === 'dark'}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                theme === 'dark'
                  ? 'bg-[#2F7D4F] text-white'
                  : 'text-[#4B5E52] hover:text-[#142219] dark:text-[#9BB0A3] dark:hover:text-[#EDE8DC]'
              }`}
            >
              <Moon className="h-4 w-4" />
              <span>ডার্ক মোড</span>
            </button>
          </div>
        </div>
      </section>

      {/* Bengali Font Size Settings */}
      <section className="rounded-3xl border border-[#113A22]/12 bg-white p-6 sm:p-7 space-y-5 dark:border-white/10 dark:bg-[#14201A]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-bengali-serif text-xl font-bold text-[#142219] dark:text-[#EDE8DC]">
              বাংলা ফন্টের আকার
            </h2>
            <p className="mt-1 text-sm text-[#54675B] dark:text-[#9BB0A3]">
              গীতিকথা পড়ার পাতায় বাংলা অক্ষরের আকার নির্ধারণ করুন
            </p>
          </div>

          <span className="text-sm font-semibold tabular-nums text-[#113A22] dark:text-[#A3D9B5]">
            বর্তমান আকার: {toBengaliDigits(fontSize)} px
          </span>
        </div>

        {/* Preset buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {FONT_PRESETS.map((preset) => {
            const active = fontSize === preset.size;
            return (
              <button
                key={preset.size}
                type="button"
                onClick={() => onChangeFontSize(preset.size)}
                className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#113A22] text-[#FAF6EE] dark:bg-[#2F7D4F] dark:text-white'
                    : 'bg-[#FAF6EE] text-[#3F5146] hover:bg-[#EBF1EC] dark:bg-[#1C2D24] dark:text-[#C4D3CA] dark:hover:bg-[#23382D]'
                }`}
              >
                {preset.label} ({toBengaliDigits(preset.size)})
              </button>
            );
          })}
        </div>

        {/* Fine slider + stepper */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onChangeFontSize(fontSize - 1)}
            disabled={fontSize <= MIN_LYRICS_FONT_SIZE}
            aria-label="ফন্ট ছোট করুন"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#113A22]/15 bg-[#FAF6EE] text-[#142219] hover:bg-[#EBF1EC] disabled:opacity-40 dark:border-white/12 dark:bg-[#1C2D24] dark:text-[#EDE8DC]"
          >
            <Minus className="h-4 w-4" />
          </button>

          <input
            type="range"
            min={MIN_LYRICS_FONT_SIZE}
            max={MAX_LYRICS_FONT_SIZE}
            step={1}
            value={fontSize}
            onChange={(e) => onChangeFontSize(Number(e.target.value))}
            aria-label="বাংলা ফন্টের আকার স্লাইডার"
            className="h-2 flex-1 cursor-pointer accent-[#113A22] dark:accent-[#52B778]"
          />

          <button
            type="button"
            onClick={() => onChangeFontSize(fontSize + 1)}
            disabled={fontSize >= MAX_LYRICS_FONT_SIZE}
            aria-label="ফন্ট বড় করুন"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#113A22]/15 bg-[#FAF6EE] text-[#142219] hover:bg-[#EBF1EC] disabled:opacity-40 dark:border-white/12 dark:bg-[#1C2D24] dark:text-[#EDE8DC]"
          >
            <Plus className="h-4 w-4" />
          </button>

          {fontSize !== DEFAULT_LYRICS_FONT_SIZE && (
            <button
              type="button"
              onClick={() => onChangeFontSize(DEFAULT_LYRICS_FONT_SIZE)}
              aria-label="ডিফল্ট ফন্ট আকার"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#596D60] hover:bg-[#FAF6EE] dark:text-[#96ABA0] dark:hover:bg-[#1C2D24]"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Live Bengali Preview */}
        <div className="rounded-2xl border border-[#113A22]/10 bg-[#FAF6EE] p-5 dark:border-white/10 dark:bg-[#0D1511]">
          <p className="text-xs text-[#617467] dark:text-[#96ABA0]">
            নমুনা বাংলা প্রিভিউ
          </p>
          <p
            className="mt-2 lyrics-body font-medium text-[#142219] dark:text-[#EDE8DC]"
            style={{ fontSize: `${fontSize}px`, lineHeight: 1.8 }}
          >
            সিতেশ দাশ ডায়েরি — বাংলা গীতিকবিতার অফলাইন সংকলন।
          </p>
        </div>
      </section>

      {/* About the Artist (শিল্পী পরিচিতি) */}
      <section className="rounded-3xl border border-[#113A22]/12 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-[#14201A]">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#113A22]/10 dark:border-white/10">
          <h2 className="font-bengali-serif text-xl sm:text-2xl font-bold text-[#142219] dark:text-[#EDE8DC]">
            শিল্পী পরিচিতি
          </h2>
          <span className="text-xs sm:text-sm text-[#617467] dark:text-[#96ABA0]">
            About Artist
          </span>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div className="h-28 w-28 shrink-0 rounded-full border border-[#113A22]/15 bg-[#FAF6EE] p-1.5 dark:border-white/10 dark:bg-[#0D1511] overflow-hidden flex items-center justify-center">
            {!portraitFailed ? (
              <img
                src={lyricist.portraitPath}
                alt={lyricist.nameBn}
                referrerPolicy="no-referrer"
                onError={() => setPortraitFailed(true)}
                className="h-full w-full object-contain"
              />
            ) : (
              <User className="h-10 w-10 text-[#113A22] dark:text-[#A3D9B5]" />
            )}
          </div>

          <div className="space-y-2 text-center sm:text-left">
            <h3 className="font-bengali-serif text-2xl font-bold text-[#113A22] dark:text-[#F4EFE4]">
              {lyricist.nameBn}
            </h3>
            {lyricist.lifespanBn && (
              <div className="flex justify-center sm:justify-start">
                <p className="inline-flex items-center rounded-full border border-[#1B4332]/20 bg-[#FAF6EE] px-4 py-1 text-[15px] sm:text-base font-semibold tracking-wide text-[#1B4332] shadow-xs dark:border-[#8CE0AA]/25 dark:bg-[#1A2B22] dark:text-[#D3EFE0] tabular-nums">
                  {lyricist.lifespanBn}
                </p>
              </div>
            )}
            <p className="text-sm text-[#54675B] dark:text-[#9BB0A3]">
              {lyricist.titleBn}
            </p>
            <p className="pt-1 text-sm sm:text-base leading-relaxed text-[#2D3E33] dark:text-[#D1DCD5]">
              {lyricist.shortBioBn}
            </p>
          </div>
        </div>

        {/* Structured Life & Legacy Details */}
        <dl className="mt-6 space-y-4 pt-6 border-t border-[#113A22]/10 dark:border-white/10 text-sm sm:text-base leading-relaxed">
          {lyricist.birthInfoBn && (
            <div className="space-y-1">
              <dt className="font-bengali-serif font-bold text-[#113A22] dark:text-[#A3D9B5]">
                জন্ম ও জন্মস্থান
              </dt>
              <dd className="text-[#324338] dark:text-[#CBD6CF]">
                {lyricist.birthInfoBn}
              </dd>
            </div>
          )}

          {lyricist.musicalLifeBn && (
            <div className="space-y-1">
              <dt className="font-bengali-serif font-bold text-[#113A22] dark:text-[#A3D9B5]">
                সংগীতজীবন
              </dt>
              <dd className="text-[#324338] dark:text-[#CBD6CF]">
                {lyricist.musicalLifeBn}
              </dd>
            </div>
          )}

          {lyricist.passingBn && (
            <div className="space-y-1">
              <dt className="font-bengali-serif font-bold text-[#113A22] dark:text-[#A3D9B5]">
                প্রয়াণ
              </dt>
              <dd className="text-[#324338] dark:text-[#CBD6CF]">
                {lyricist.passingBn}
              </dd>
            </div>
          )}

          {lyricist.tributeBn && (
            <div className="space-y-1">
              <dt className="font-bengali-serif font-bold text-[#113A22] dark:text-[#A3D9B5]">
                শ্রদ্ধাঞ্জলি
              </dt>
              <dd className="text-[#324338] dark:text-[#CBD6CF]">
                {lyricist.tributeBn}
              </dd>
            </div>
          )}
        </dl>

        {/* Centered Memorial Quote Card */}
        {lyricist.quoteBn && (
          <blockquote className="mt-6 rounded-2xl border border-[#9B7A3B]/25 bg-[#FAF4E7]/90 px-5 py-5 sm:px-7 sm:py-6 text-center dark:border-[#C5A467]/22 dark:bg-[#192820]/90">
            <p className="font-bengali-serif text-base sm:text-lg font-semibold leading-relaxed text-[#113A22] dark:text-[#F3ECE0]">
              “{lyricist.quoteBn}”
            </p>
          </blockquote>
        )}
      </section>

      {/* Official Contact & Submission Notice */}
      {contact && (
        <section className="rounded-3xl border border-[#113A22]/12 bg-white p-6 sm:p-7 space-y-4 dark:border-white/10 dark:bg-[#14201A]">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF6EE] text-[#113A22] dark:bg-[#1C2D24] dark:text-[#A3D9B5]">
              <Phone className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-bengali-serif text-xl font-bold text-[#142219] dark:text-[#EDE8DC]">
                বিশেষ দ্রষ্টব্য ও যোগাযোগ
              </h2>
              <p className="text-xs sm:text-sm text-[#54675B] dark:text-[#9BB0A3]">
                অফিসিয়াল হোয়াটসঅ্যাপ · {contact.whatsappDisplayBn}
              </p>
            </div>
          </div>

          <p className="whitespace-pre-line text-sm sm:text-base leading-relaxed text-[#324338] dark:text-[#CBD6CF]">
            {contact.noticeBn}
          </p>

          <div className="pt-1">
            <button
              type="button"
              onClick={handleCopyPhone}
              className="inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-xl border border-[#113A22]/18 bg-[#FAF6EE] px-4 py-2.5 text-left text-sm font-medium text-[#113A22] transition-colors hover:bg-[#EBF1EC] dark:border-white/15 dark:bg-[#1C2D24] dark:text-[#EDE8DC] dark:hover:bg-[#23382D]"
            >
              {copiedPhone ? (
                <Check className="h-4 w-4 text-[#113A22] dark:text-[#6EE09B]" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              <span>
                {copiedPhone
                  ? 'নম্বর কপি হয়েছে'
                  : `হোয়াটসঅ্যাপ নাম্বার কপি করুন (${contact.whatsappDisplayBn})`}
              </span>
            </button>
          </div>
        </section>
      )}

      {/* About the App */}
      <section className="rounded-3xl border border-[#113A22]/12 bg-white p-6 sm:p-7 space-y-4 dark:border-white/10 dark:bg-[#14201A]">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF6EE] text-[#113A22] dark:bg-[#1C2D24] dark:text-[#A3D9B5]">
            <BookMarked className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-bengali-serif text-xl font-bold text-[#142219] dark:text-[#EDE8DC]">
              অ্যাপ সম্পর্কে
            </h2>
            <p className="text-xs sm:text-sm text-[#54675B] dark:text-[#9BB0A3] tabular-nums">
              {database.appNameBn} · সংস্করণ {toBengaliDigits(database.appVersion)} · মোট {toBengaliDigits(database.songs.length)}টি গান
            </p>
          </div>
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-[#324338] dark:text-[#CBD6CF]">
          “{database.appNameBn}” হলো গীতিকার সিতেশ দাশ-এর {toBengaliDigits(database.songs.length)}টি মৌলিক বাংলা গীতিকথা সংরক্ষণের জন্য নির্মিত একটি সম্পূর্ণ অফলাইন অ্যাপ্লিকেশন। এটি ইন্টারনেট সংযোগ ছাড়াই বিভাগভিত্তিক গান দেখা, তাৎক্ষণিক বাংলা অনুসন্ধান, প্রিয় গান সংরক্ষণ এবং আরামদায়ক পাঠের সুবিধা প্রদান করে।
        </p>

        <div className="flex items-start gap-3 rounded-2xl border border-[#113A22]/10 bg-[#FAF6EE] p-4 text-xs sm:text-sm text-[#3F5146] dark:border-white/10 dark:bg-[#0D1511] dark:text-[#B5C6BC]">
          <ShieldCheck className="h-5 w-5 mt-0.5 shrink-0 text-[#113A22] dark:text-[#6EE09B]" />
          <p className="leading-relaxed">
            গোপনীয়তা ও অফলাইন নিশ্চয়তা: এই অ্যাপটি কোনো অপ্রয়োজনীয় ইন্টারনেট অনুমতি ব্যবহার করে না। সমস্ত গানের বিভাগ, গীতিকথা এবং প্রিয় তালিকা সম্পূর্ণ স্থানীয় ডেটাবেসে সংরক্ষিত থাকে।
          </p>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={handleShareApp}
            className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border-[1.5px] border-[#1a3c2f] bg-[#FAF6EE] px-6 py-2.5 text-sm font-semibold text-[#1a3c2f] shadow-sm transition-all duration-150 hover:bg-[#EBF1EC] active:scale-95 active:bg-[#1a3c2f] active:text-[#FAF6EE] dark:border-[#8CE0AA]/60 dark:bg-[#1A2B22] dark:text-[#D3EFE0] dark:hover:bg-[#23382D] dark:active:bg-[#2F7D4F] dark:active:text-white"
          >
            <Share2 className="h-4 w-4 shrink-0" />
            <span>অ্যাপ শেয়ার করুন</span>
          </button>
        </div>
      </section>
    </div>
  );
}
