import React from 'react';
import { School, ImageOff } from 'lucide-react';
import type { Workspace } from './useWorkspace';
import { getJenjang, labelJenjang } from '../rpp/utils/jenjang';
import { PRESET_SMK_MUH_BAWANG } from '../rpp/utils/presetSekolah';

/** Ringkasan identitas di Langkah 1 beserta dua jalan masuk: isi manual atau data bawaan. */
export const IdentityCard: React.FC<{ ws: Workspace }> = ({ ws }) => {
  const id = ws.identity;
  const terisi = id.schoolName.trim().length > 0;
  const sudahPreset = id.schoolName === PRESET_SMK_MUH_BAWANG.schoolName;
  const detail = [
    labelJenjang(getJenjang(id)),
    id.kelas ? `Kelas ${id.kelas}` : '',
    id.fase ? `Fase ${id.fase}` : '',
    id.mataPelajaran || '',
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <section className="rt-card no-print px-4 py-3 flex flex-wrap items-center gap-3" aria-label="Identitas">
      <div className="w-12 h-12 shrink-0 rounded-lg border border-[#e5e0da] bg-white flex items-center justify-center overflow-hidden">
        {id.logoSekolah ? (
          <img src={id.logoSekolah} alt="" className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
        ) : (
          <ImageOff className="w-5 h-5 text-neutral-400" aria-hidden="true" />
        )}
      </div>
      <div className="flex-1 min-w-[12rem]">
        <span className="rt-label">Identitas</span>
        <p className="font-semibold text-sm text-neutral-900 leading-tight">
          {terisi ? id.schoolName : 'Belum diisi'}
        </p>
        <p className="text-xs text-neutral-600 mt-0.5">
          {terisi || id.mataPelajaran ? detail : 'Isi sendiri, atau pakai data bawaan.'}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {!sudahPreset && (
          <button type="button" className="rt-btn rt-btn-sm" onClick={ws.handleUsePresetSekolah}>
            Pakai data bawaan
          </button>
        )}
        <button
          type="button"
          className="rt-btn rt-btn-primary !text-sm !px-5 !py-3 !min-h-[46px] font-semibold"
          onClick={() => ws.setIsIdentityModalOpen(true)}
        >
          <School className="w-4 h-4" />
          {terisi ? 'Ubah identitas' : 'Isi identitas'}
        </button>
      </div>
    </section>
  );
};
