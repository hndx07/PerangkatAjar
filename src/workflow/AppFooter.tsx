import React from 'react';
import { Code2, Heart } from 'lucide-react';

interface AppFooterProps {
  onOpenDonasi: () => void;
}

/** Footer layar (tidak ikut tercetak): kredit pengembang, keterangan gratis/open source, dan tautan donasi. */
export const AppFooter: React.FC<AppFooterProps> = ({ onOpenDonasi }) => (
  <footer className="bg-[#FFFDF7] border-t-2 border-black py-6 px-4 text-center mt-12 no-print">
    <div className="max-w-7xl mx-auto flex flex-col items-center gap-2.5 text-xs text-neutral-600">
      <a
        href="https://rutusdev.com"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 font-mono text-xs font-black text-neutral-900 bg-amber-200 border-2 border-black px-3.5 py-1 rounded-lg shadow-[2px_2px_0px_#000]"
      >
        <Code2 className="w-4 h-4" aria-hidden="true" />
        <span>developed by @hndx07</span>
      </a>
      <p className="max-w-xl leading-relaxed font-medium">
        Dibuat untuk membantu kemudahan administrasi guru Indonesia. Aplikasi open source ini gratis digunakan (free to
        use).
      </p>
      <button
        type="button"
        onClick={onOpenDonasi}
        className="inline-flex items-center gap-1.5 text-xs font-black text-neutral-900 underline underline-offset-4 min-h-10 px-2"
      >
        <Heart className="w-3.5 h-3.5 text-rose-600" aria-hidden="true" />
        <span>Free to donate</span>
      </button>
    </div>
  </footer>
);
