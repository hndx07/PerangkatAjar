import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface StepNavProps {
  /** Petunjuk satu kalimat: apa yang perlu dilakukan di langkah ini. */
  hint: string;
  backLabel?: string;
  onBack?: () => void;
  nextLabel?: string;
  onNext?: () => void;
  nextDisabled?: boolean;
}

/**
 * Bilah navigasi bawah yang selalu terlihat: satu-satunya tombol Kembali / Lanjut per langkah,
 * sehingga guru tidak perlu menggulir halaman panjang untuk menemukan langkah berikutnya.
 */
export const StepNav: React.FC<StepNavProps> = ({ hint, backLabel, onBack, nextLabel, onNext, nextDisabled }) => (
  <div className="sticky bottom-0 z-40 bg-[#FFFDF7] border-t-[3px] border-black shadow-[0_-3px_0_0_#000] no-print">
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center gap-2 sm:gap-3">
      {onBack && backLabel && (
        <button
          type="button"
          onClick={onBack}
          className="neo-btn px-3 sm:px-4 py-2 bg-white hover:bg-neutral-100 text-black rounded-xl text-xs sm:text-sm font-black flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          {backLabel}
        </button>
      )}
      <p className="flex-1 min-w-[10rem] text-[11px] sm:text-xs font-bold text-neutral-700 leading-snug">{hint}</p>
      {onNext && nextLabel && (
        <button
          type="button"
          onClick={onNext}
          disabled={nextDisabled}
          className="neo-btn ml-auto px-4 sm:px-5 py-2 bg-neutral-900 hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed text-amber-300 rounded-xl text-xs sm:text-sm font-black flex items-center gap-2"
        >
          {nextLabel}
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  </div>
);
