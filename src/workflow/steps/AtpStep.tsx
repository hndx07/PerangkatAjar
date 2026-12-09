import React from 'react';
import { BookOpen, FileSpreadsheet, RotateCcw } from 'lucide-react';
import { ExcelUploadZone } from '../../rpp/components/ExcelUploadZone';
import { StepNav } from '../StepNav';
import { StepHero, heroBtn } from './StepHero';
import type { Workspace } from '../useWorkspace';

/** Langkah 1: sumber data CP/RPP → ATP. Hasilnya menjadi dasar Langkah 2-4. */
export const AtpStep: React.FC<{ ws: Workspace }> = ({ ws }) => {
  const unitCount = ws.units.length;

  return (
    <div className="flex-1 flex flex-col">
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-5 space-y-5">
        <StepHero
          langkah="Langkah 1 dari 4 · ATP"
          judul="Mulai dari data: unggah Excel atau pilih contoh"
          aksi={
            <button type="button" onClick={() => ws.setIsGuidelineModalOpen(true)} className={heroBtn}>
              <BookOpen className="w-4 h-4 text-[#38BDF8]" />
              Panduan regulasi
            </button>
          }
        >
          Data yang Anda masukkan di sini otomatis menjadi dasar Materi (Langkah 2), RPP (Langkah 3), dan dokumen
          cetak (Langkah 4). Cetak dilakukan di Langkah 4.
        </StepHero>

        {/* Sumber data */}
        <section aria-labelledby="sumber-atp" className="rt-card no-print">
          <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#e5e0da]">
            <h3 id="sumber-atp" className="font-semibold text-base text-neutral-900">
              Sumber data ATP
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rt-pill">
                {unitCount} unit · {ws.currentDataMode === 'rpp' ? 'Excel RPP Terintegrasi' : 'Excel CP'}
              </span>
              <button
                type="button"
                onClick={ws.handleResetStoredData}
                className="rt-btn rt-btn-sm rt-btn-danger"
                title="Hapus semua data tersimpan di browser ini dan kembali ke data awal"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset semua data
              </button>
            </div>
          </div>
          <div className="px-3 sm:px-4 py-4">
            <ExcelUploadZone
              rawRows={ws.rawRows}
              rppRows={ws.rppRows}
              currentMode={ws.currentDataMode}
              onExcelUploaded={ws.handleExcelUploaded}
              onRawRowsUpdated={ws.handleRawRowsUpdated}
              onRppRowsUpdated={ws.handleRppRowsUpdated}
              onSelectSample={ws.handleSelectSample}
              currentSubject={ws.identity.mataPelajaran}
              onOpenExcelGuideModal={() => ws.setIsExcelGuideModalOpen(true)}
            />
          </div>
        </section>

        {/* Ekspor ATP. Pratinjau dokumen hanya ada di Langkah 4 (Cetak). */}
        <section aria-labelledby="dokumen-atp" className="rt-card-sand px-4 py-3 flex flex-wrap items-center justify-between gap-3 no-print">
          <div>
            <h3 id="dokumen-atp" className="font-semibold text-sm text-neutral-900">
              Alur Tujuan Pembelajaran (ATP)
            </h3>
            <p className="text-xs text-neutral-600 mt-0.5">Pratinjau dokumen tersedia di Langkah 4 · Cetak.</p>
          </div>
          <button
            type="button"
            onClick={ws.handleExportAtp}
            disabled={unitCount === 0}
            className="rt-btn rt-btn-sm"
            title="Unduh matriks ATP sebagai file Excel"
          >
            <FileSpreadsheet className="w-4 h-4 text-[#0369A1]" />
            Unduh ATP (Excel)
          </button>
        </section>
      </main>

      <StepNav
        hint={
          unitCount > 0
            ? `ATP siap: ${unitCount} unit materi. Langkah 2 terisi otomatis dari ATP ini.`
            : 'Unggah Excel atau pilih contoh data di atas untuk memulai.'
        }
        nextLabel="Lanjut ke Materi"
        onNext={() => ws.goToStep('materi')}
        nextDisabled={unitCount === 0}
      />
    </div>
  );
};
