import React, { useState } from 'react';
import { School, Save, ChevronRight } from 'lucide-react';
import type { Workspace } from './useWorkspace';
import type { WorkflowStep } from './types';
import { APP_LOGO_URL, APP_LOGO_URL_FULL, APP_NAME, SCHOOL_SHORT } from './brand';

interface StepperProps {
  ws: Workspace;
  /** Dipanggil sebelum pindah langkah/membuka identitas (mis. menutup halaman donasi). */
  onBeforeNavigate?: () => void;
}

interface StepDef {
  id: WorkflowStep;
  nomor: string;
  judul: string;
  deskripsi: string;
}

const STEPS: StepDef[] = [
  { id: 'atp', nomor: '01', judul: 'ATP', deskripsi: 'Unggah data dan periksa Alur Tujuan Pembelajaran' },
  { id: 'materi', nomor: '02', judul: 'Materi', deskripsi: 'Buat prompt slide materi dan hubungkan tautannya' },
  { id: 'rpp', nomor: '03', judul: 'RPP', deskripsi: 'Lengkapi RPP dan lampiran (gambar atau thumbnail video)' },
  { id: 'cetak', nomor: '04', judul: 'Cetak', deskripsi: 'Preview dokumen lalu cetak dalam F4 Landscape' },
];

/** Bilah atas: logo, empat langkah, status simpan, dan satu-satunya tombol Identitas. */
export const Stepper: React.FC<StepperProps> = ({ ws, onBeforeNavigate }) => {
  const [logoSrc, setLogoSrc] = useState(APP_LOGO_URL);
  const total = ws.units.length;

  const badgeFor = (id: WorkflowStep): string | null => {
    if (id === 'atp') return total > 0 ? `${total} unit` : null;
    if (id === 'materi') return total > 0 ? `${ws.linkedCount}/${total} terhubung` : null;
    return null;
  };

  const simpanOk = ws.storageStatus === 'ok';

  return (
    <div className="sticky top-0 z-50 px-3 sm:px-4 pt-3 no-print">
      <div className="rt-nav max-w-7xl mx-auto px-3 py-2 flex items-center gap-2 sm:gap-3">
        <img
          src={logoSrc}
          alt={APP_NAME}
          title={`${APP_NAME} · ${SCHOOL_SHORT}`}
          className="h-9 w-auto max-w-[8.5rem] object-contain shrink-0"
          referrerPolicy="no-referrer"
          onError={() => setLogoSrc(APP_LOGO_URL_FULL)}
        />

        <nav aria-label="Alur kerja" className="flex-1 flex items-center justify-center gap-0.5 sm:gap-1 min-w-0">
          {STEPS.map((s, i) => {
            const active = ws.step === s.id;
            const badge = badgeFor(s.id);
            return (
              <React.Fragment key={s.id}>
                {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-neutral-300 shrink-0 hidden sm:block" aria-hidden />}
                <button
                  type="button"
                  className="rt-step min-w-0"
                  aria-current={active ? 'step' : undefined}
                  title={`Langkah ${i + 1}: ${s.deskripsi}`}
                  onClick={() => {
                    onBeforeNavigate?.();
                    ws.goToStep(s.id);
                  }}
                >
                  <span className="rt-step-no">{s.nomor}</span>
                  <span className="leading-tight min-w-0">
                    <span className="block text-[13px] font-semibold">{s.judul}</span>
                    {badge && (
                      <span className={`hidden md:block text-[10px] font-mono ${active ? 'text-neutral-400' : 'text-neutral-500'}`}>
                        {badge}
                      </span>
                    )}
                  </span>
                </button>
              </React.Fragment>
            );
          })}
        </nav>

        <span
          className={`hidden lg:inline-flex rt-pill shrink-0 ${simpanOk ? '' : '!border-red-300 !bg-red-50 !text-red-800'}`}
          title={
            simpanOk
              ? 'Semua perubahan disimpan otomatis di browser ini.'
              : 'Penyimpanan otomatis bermasalah (mungkin penuh). Ekspor Excel untuk mengamankan data, atau kurangi jumlah gambar lampiran.'
          }
        >
          <Save className="w-3 h-3" />
          {simpanOk ? `Tersimpan ${ws.savedKb} KB` : 'Simpan bermasalah'}
        </span>

        <button
          type="button"
          className="rt-btn rt-btn-sm shrink-0"
          title="Atur sekolah, guru, kepala sekolah, mapel, kelas, dan fase"
          onClick={() => {
            onBeforeNavigate?.();
            ws.setIsIdentityModalOpen(true);
          }}
        >
          <School className="w-3.5 h-3.5 text-[#0369A1]" />
          <span>Identitas</span>
        </button>
      </div>
    </div>
  );
};
