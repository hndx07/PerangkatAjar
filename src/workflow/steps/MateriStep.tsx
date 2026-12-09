import React, { useMemo, useState } from 'react';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import type { PromptFormData } from '../../materi/types';
import { generatePromptInduk } from '../../materi/utils/promptGenerator';
import { PresetSelector } from '../../materi/components/PresetSelector';
import { SectionIdentitas } from '../../materi/components/SectionIdentitas';
import { SectionKelasAlur } from '../../materi/components/SectionKelasAlur';
import { SectionAktivitas } from '../../materi/components/SectionAktivitas';
import { SectionAsesmenOutput } from '../../materi/components/SectionAsesmenOutput';
import { SectionVisualCatatan } from '../../materi/components/SectionVisualCatatan';
import { PromptPreviewPanel } from '../../materi/components/PromptPreviewPanel';
import { AutofillModal } from '../../materi/components/AutofillModal';
import { UnitPicker, UnitStatusLegend } from '../UnitPicker';
import { LinkPanel } from '../LinkPanel';
import { BloggerGuide } from '../BloggerGuide';
import { StepHero } from './StepHero';
import { StepNav } from '../StepNav';
import { readLinks } from '../bridge';
import type { Workspace } from '../useWorkspace';
import type { WorkflowUnit } from '../types';

/** Ringkasan ATP unit aktif: sumber isian otomatis form di bawahnya. */
const AtpSummary: React.FC<{ unit: WorkflowUnit; onReset: () => void }> = ({ unit, onReset }) => {
  const cp = unit.atpItems[0]?.capaianPembelajaran;
  return (
    <section className="rt-card no-print">
      <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-semibold text-sm text-neutral-900">
          Dasar dari ATP — Unit {unit.nomor}: {unit.judul}
        </span>
        <span className="text-[11px] font-mono font-bold bg-amber-100 border border-black rounded px-2 py-0.5">
          {unit.jp || 'JP belum diisi'}
          {unit.elemen ? ` · ${unit.elemen}` : ''}
        </span>
      </div>
      <div className="px-4 pb-4 space-y-3 text-xs text-neutral-800">
        {cp && (
          <p>
            <span className="font-black">Capaian Pembelajaran: </span>
            {cp}
          </p>
        )}
        {unit.atpItems.length > 0 ? (
          <ul className="space-y-2">
            {unit.atpItems.map((a) => (
              <li key={a.id} className="border border-[#e5e0da] rounded-lg p-2.5 bg-[#fcfbfa]">
                <span className="font-mono font-black bg-white border border-black rounded px-1.5 py-0.5 mr-2">
                  {a.kodeTp}
                </span>
                {a.tujuanPembelajaran}
                {a.alurTujuanPembelajaran && (
                  <p className="mt-1 text-neutral-600">
                    <span className="font-bold">Alur: </span>
                    {a.alurTujuanPembelajaran}
                  </p>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="italic text-neutral-500">Belum ada butir ATP untuk unit ini.</p>
        )}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <p className="text-[11px] text-neutral-600 flex-1 min-w-[12rem]">
            Form di bawah terisi otomatis dari data ini. Anda bebas mengubahnya; perubahan tersimpan per unit.
          </p>
          <button
            type="button"
            onClick={onReset}
            className="rt-btn rt-btn-sm"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Isi ulang dari ATP
          </button>
        </div>
      </div>
    </section>
  );
};

export const MateriStep: React.FC<{ ws: Workspace }> = ({ ws }) => {
  const { activeUnit, materiForm } = ws;

  const [copied, setCopied] = useState(false);
  const [includeSectionsBCD, setIncludeSectionsBCD] = useState(true);
  const [cleanUnusedLines, setCleanUnusedLines] = useState(false);
  const [isAutofillOpen, setIsAutofillOpen] = useState(false);

  const generatedPrompt = useMemo(
    () => (materiForm ? generatePromptInduk(materiForm, { includeSectionsBCD, cleanUnusedLines }) : ''),
    [materiForm, includeSectionsBCD, cleanUnusedLines]
  );

  if (!activeUnit || !materiForm) {
    return (
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-12">
        <div className="rt-card p-6 text-center space-y-3">
          <h2 className="font-display font-black text-xl">Belum ada unit materi</h2>
          <p className="text-sm text-neutral-700">
            Isi data di Langkah 1 agar unit materi tersedia. Langkah ini opsional dan boleh dilewati.
          </p>
          <button
            type="button"
            onClick={() => ws.goToStep('atp')}
            className="rt-btn rt-btn-primary"
          >
            <ArrowLeft className="w-4 h-4" />
            Ke Langkah 1: ATP
          </button>
        </div>
      </main>
    );
  }

  const handleFieldChange = <K extends keyof PromptFormData>(field: K, value: PromptFormData[K]) => {
    ws.updateMateriForm({ [field]: value } as Partial<PromptFormData>);
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      ws.showNotification('Prompt Induk berhasil disalin ke clipboard!');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      ws.showNotification('⚠️ Gagal menyalin otomatis. Pilih teks di panel prompt lalu salin manual.');
    }
  };

  const handleDownloadPrompt = () => {
    const mapel = (materiForm.mataPelajaran || 'MATERI').replace(/[^\p{L}\p{N}]+/gu, '-');
    const filename = `PROMPT-SLIDE-U${activeUnit.nomor}-${mapel}-${Date.now()}.md`;
    const blob = new Blob([generatedPrompt], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
    ws.showNotification(`File ${filename} berhasil diunduh!`);
  };

  // Tautan tersimpan ikut menjadi bagian kunci agar panel tautan selalu sinkron dengan RPP
  const links = readLinks(activeUnit.modul);
  const linkPanelKey = [
    activeUnit.key,
    links.tautanMateri,
    links.embedMateri,
    links.tautanLkpd,
    links.embedLkpd,
  ].join('|');

  return (
    <div className="flex-1 flex flex-col">
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-6 w-full space-y-5">
        <StepHero langkah="Langkah 3 dari 4 · Materi (opsional)" judul="Buat prompt slide materi untuk setiap unit">
          Langkah ini opsional, untuk guru yang ingin bereksperimen memakai blog sebagai media pembelajaran. Pilih unit,
          salin prompt ke AI, lalu tempel tautan hasilnya di panel “Hubungkan hasil materi ke RPP”. Tanpa langkah ini,
          RPP tetap lengkap dan bisa dicetak.
        </StepHero>

        <BloggerGuide />

        {/* Pemilih unit */}
        <section className="space-y-2 no-print" aria-label="Pilih unit">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-semibold text-sm text-neutral-900">Pilih unit materi</h3>
            <UnitStatusLegend />
          </div>
          <UnitPicker
            units={ws.units}
            materi={ws.materi}
            activeIndex={activeUnit.index}
            onSelect={(i) => ws.openUnit(i)}
          />
        </section>

        <AtpSummary unit={activeUnit} onReset={ws.resetMateriUnit} />

        <PresetSelector
          currentData={materiForm}
          onSelectPreset={ws.applyMateriPreset}
          onOpenAutofill={() => setIsAutofillOpen(true)}
        />

        {/* Editor form (kiri) & prompt langsung (kanan) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            {/* Semua bagian isian tampil berurutan: tidak ada tab atau tombol tampil/sembunyi */}
            <div className="space-y-6">
              <SectionIdentitas
                data={materiForm}
                onChange={handleFieldChange}
                onOpenAutofill={() => setIsAutofillOpen(true)}
              />
              <SectionKelasAlur data={materiForm} onChange={handleFieldChange} />
              <SectionAktivitas data={materiForm} onChange={handleFieldChange} />
              <SectionAsesmenOutput data={materiForm} onChange={handleFieldChange} />
              <SectionVisualCatatan data={materiForm} onChange={handleFieldChange} />
            </div>
          </div>

          <div className="lg:col-span-5">
            <PromptPreviewPanel
              promptText={generatedPrompt}
              onCopy={handleCopyPrompt}
              copied={copied}
              onDownload={handleDownloadPrompt}
              includeSectionsBCD={includeSectionsBCD}
              onToggleBCD={setIncludeSectionsBCD}
              cleanUnusedLines={cleanUnusedLines}
              onToggleCleanLines={setCleanUnusedLines}
            />
          </div>
        </div>

        {/* Keluaran langkah ini → RPP */}
        <LinkPanel
          key={linkPanelKey}
          unit={activeUnit}
          onSave={ws.saveMateriLinks}
        />
      </main>

      <StepNav
        hint="Opsional: salin prompt ke AI, terbitkan hasilnya, lalu tempel tautannya di panel tautan. Anda bisa lanjut kapan saja."
        backLabel="Kembali ke RPP"
        onBack={() => ws.goToStep('rpp')}
        nextLabel="Lanjut ke Preview & Cetak"
        onNext={() => ws.goToStep('cetak')}
      />

      <AutofillModal
        isOpen={isAutofillOpen}
        onClose={() => setIsAutofillOpen(false)}
        onApply={ws.applyMateriPreset}
      />
    </div>
  );
};
