import { useState, useCallback, useEffect, useRef } from 'react';
import { Download, Share, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';
import type { DiaryHistoryState } from '../types/diary';

interface PWAInstallButtonProps {
  variant?: 'header' | 'card';
  onInstalled?: () => void;
}

export function PWAInstallButton({
  variant = 'header',
  onInstalled,
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const pushedModalRef = useRef(false);

  const openIOSGuide = useCallback(() => {
    if (showIOSGuide) return;
    const current = window.history.state as Partial<DiaryHistoryState> | null;
    const nextDepth = typeof current?.depth === 'number' ? current.depth + 1 : 1;
    window.history.pushState(
      {
        ...(current && typeof current === 'object' ? current : {}),
        __siteshDiary: true,
        depth: nextDepth,
        route: current?.route ?? { name: 'home' },
        lastCategoryId: current?.lastCategoryId ?? 'lokenath',
        modal: 'ios-install',
      } satisfies DiaryHistoryState,
      ''
    );
    pushedModalRef.current = true;
    setShowIOSGuide(true);
  }, [showIOSGuide]);

  const closeIOSGuide = useCallback(() => {
    if (pushedModalRef.current) {
      pushedModalRef.current = false;
      window.history.back();
      return;
    }
    setShowIOSGuide(false);
  }, []);

  useEffect(() => {
    if (!showIOSGuide) return;

    const handlePopState = (event: PopStateEvent) => {
      const state = event.state as Partial<DiaryHistoryState> | null;
      if (state?.modal !== 'ios-install') {
        pushedModalRef.current = false;
        setShowIOSGuide(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeIOSGuide();
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [showIOSGuide, closeIOSGuide]);

  if (isInstalled) {
    return null;
  }

  const handleInstallClick = async () => {
    const accepted = await install();
    if (accepted && onInstalled) {
      onInstalled();
    }
  };

  if (isInstallable) {
    if (variant === 'card') {
      return (
        <div className="rounded-2xl border border-[#113A22]/15 bg-[#FAF6EE] p-5 dark:border-white/10 dark:bg-[#1A2A22]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bengali-serif text-lg font-bold text-[#142219] dark:text-[#EDE8DC]">
                অ্যাপ হিসেবে ইনস্টল করুন
              </h3>
              <p className="mt-1 text-sm text-[#4F6155] dark:text-[#A3B6AA]">
                ইন্টারনেট ছাড়াই সব গান ও ছবি পড়তে ফোনের হোম স্ক্রিনে সিতেশ দাশ ডায়েরি যুক্ত করুন।
              </p>
            </div>
            <button
              type="button"
              onClick={handleInstallClick}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#113A22] px-5 py-2.5 text-sm font-medium text-[#FAF6EE] transition-colors hover:bg-[#0B2918] dark:bg-[#2F7D4F] dark:text-white dark:hover:bg-[#256740] whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" />
              <span>অ্যাপ ইনস্টল</span>
            </button>
          </div>
        </div>
      );
    }

    return (
      <button
        type="button"
        onClick={handleInstallClick}
        aria-label="অ্যাপ ইনস্টল করুন"
        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#113A22]/20 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-[#113A22] transition-colors hover:bg-[#EBF1EC] dark:border-white/15 dark:bg-[#1C2D24] dark:text-[#EDE8DC] dark:hover:bg-[#23382D] whitespace-nowrap shrink-0"
      >
        <Download className="h-4 w-4 shrink-0" />
        <span className="hidden sm:inline">ইনস্টল</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        {variant === 'card' ? (
          <div className="rounded-2xl border border-[#113A22]/15 bg-[#FAF6EE] p-5 dark:border-white/10 dark:bg-[#1A2A22]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-bengali-serif text-lg font-bold text-[#142219] dark:text-[#EDE8DC]">
                  আইফোন / আইপ্যাডে ইনস্টল করুন
                </h3>
                <p className="mt-1 text-sm text-[#4F6155] dark:text-[#A3B6AA]">
                  অফলাইনে সব গান পড়তে হোম স্ক্রিনে সিতেশ দাশ ডায়েরি যুক্ত করার নিয়ম দেখুন।
                </p>
              </div>
              <button
                type="button"
                onClick={openIOSGuide}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#113A22] px-5 py-2.5 text-sm font-medium text-[#FAF6EE] transition-colors hover:bg-[#0B2918] dark:bg-[#2F7D4F] dark:text-white dark:hover:bg-[#256740] whitespace-nowrap shrink-0"
              >
                <Share className="h-4 w-4" />
                <span>ইনস্টল নির্দেশিকা</span>
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={openIOSGuide}
            aria-label="আইফোনে ইনস্টল করুন"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#113A22]/20 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-[#113A22] transition-colors hover:bg-[#EBF1EC] dark:border-white/15 dark:bg-[#1C2D24] dark:text-[#EDE8DC] dark:hover:bg-[#23382D] whitespace-nowrap shrink-0"
          >
            <Download className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">ইনস্টল</span>
          </button>
        )}

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeIOSGuide();
              }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          >
            <div className="w-full max-w-sm rounded-2xl border border-[#113A22]/15 bg-white p-6 shadow-xl dark:border-white/10 dark:bg-[#14201A]">
              <div className="flex items-start justify-between gap-3">
                <h3
                  id="ios-install-title"
                  className="font-bengali-serif text-xl font-bold text-[#142219] dark:text-[#EDE8DC]"
                >
                  আইফোন / আইপ্যাডে ইনস্টল করুন
                </h3>
                <button
                  type="button"
                  onClick={closeIOSGuide}
                  aria-label="বন্ধ করুন"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#54675B] hover:bg-[#FAF6EE] dark:text-[#9CB0A3] dark:hover:bg-[#1C2D24]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#2F4035] dark:text-[#CFD9D2]">
                <li>
                  ১. Safari ব্রাউজারের নিচে থাকা <strong>Share</strong> আইকনে ট্যাপ করুন।
                </li>
                <li>
                  ২. নিচে স্ক্রল করে <strong>Add to Home Screen</strong> নির্বাচন করুন।
                </li>
                <li>
                  ৩. উপরের ডানদিকে <strong>Add</strong> চাপলেই অ্যাপটি অফলাইনে ব্যবহারের জন্য যুক্ত হয়ে যাবে।
                </li>
              </ol>
              <button
                type="button"
                onClick={closeIOSGuide}
                className="mt-5 w-full min-h-[44px] rounded-xl bg-[#113A22] py-2.5 text-sm font-medium text-[#FAF6EE] transition-colors hover:bg-[#0B2918] dark:bg-[#2F7D4F] dark:text-white dark:hover:bg-[#256740]"
              >
                বুঝেছি
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed safe-floating-bottom left-3 right-3 sm:right-auto z-40 inline-flex max-w-fit items-center gap-2 rounded-xl border border-[#8F5D1C]/30 bg-[#2C1E0B] px-3.5 py-2 text-xs font-medium text-[#FFF3CF] shadow-md"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" />
      <span>অফলাইন মোড — সংরক্ষিত সব গান উপলব্ধ</span>
    </div>
  );
}
