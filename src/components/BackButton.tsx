import { ArrowLeft } from 'lucide-react';

interface BackButtonProps {
  onClick: () => void;
  label?: string;
  ariaLabel?: string;
  iconOnly?: boolean;
  /** On narrow mobile viewports (< sm), collapses cleanly to a w-10 h-10 circular button while showing the full pill on sm+ */
  responsiveIconOnly?: boolean;
  className?: string;
}

export function BackButton({
  onClick,
  label = 'ফিরে যান',
  ariaLabel,
  iconOnly = false,
  responsiveIconOnly = false,
  className = '',
}: BackButtonProps) {
  const computedAriaLabel = ariaLabel ?? label;

  if (iconOnly) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={computedAriaLabel}
        className={`group cursor-pointer inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#1A3C2F] bg-[#FFFDF9] text-[#1A3C2F] shadow-sm transition-all duration-150 hover:bg-[#1A3C2F] hover:text-[#FAF6EE] hover:shadow active:scale-95 active:bg-[#113A22] active:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A3C2F] dark:border-[#6EE09B]/60 dark:bg-[#192820] dark:text-[#E2F5E9] dark:hover:bg-[#2F7D4F] dark:hover:border-[#2F7D4F] dark:hover:text-white ${className}`}
      >
        <ArrowLeft
          className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
          strokeWidth={2.5}
        />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={computedAriaLabel}
      className={`group cursor-pointer inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#1A3C2F] bg-[#FFFDF9] text-[#1A3C2F] shadow-sm transition-all duration-150 hover:bg-[#1A3C2F] hover:text-[#FAF6EE] hover:shadow active:scale-95 active:bg-[#113A22] active:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A3C2F] dark:border-[#6EE09B]/60 dark:bg-[#192820] dark:text-[#E2F5E9] dark:hover:bg-[#2F7D4F] dark:hover:border-[#2F7D4F] dark:hover:text-white whitespace-nowrap ${
        responsiveIconOnly
          ? 'h-11 w-11 sm:h-auto sm:w-auto sm:gap-2 sm:px-4 sm:py-2'
          : 'gap-2.5 px-4 py-2'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`flex items-center justify-center rounded-full transition-colors duration-150 ${
          responsiveIconOnly
            ? 'h-full w-full sm:h-6 sm:w-6 sm:bg-[#EBF1EC] sm:text-[#1A3C2F] sm:group-hover:bg-white/20 sm:group-hover:text-white dark:sm:bg-[#233B2E] dark:sm:text-[#8CE0AA]'
            : 'h-6 w-6 bg-[#EBF1EC] text-[#1A3C2F] group-hover:bg-white/20 group-hover:text-white dark:bg-[#233B2E] dark:text-[#8CE0AA]'
        }`}
      >
        <ArrowLeft
          className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
          strokeWidth={2.5}
        />
      </span>
      <span
        className={`text-sm font-semibold tracking-tight ${
          responsiveIconOnly ? 'hidden sm:inline' : ''
        }`}
      >
        {label}
      </span>
    </button>
  );
}
