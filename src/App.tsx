import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { useWorkspace } from './workflow/useWorkspace';
import { Stepper } from './workflow/Stepper';
import { AtpStep } from './workflow/steps/AtpStep';
import { MateriStep } from './workflow/steps/MateriStep';
import { RppStep } from './workflow/steps/RppStep';
import { CetakStep } from './workflow/steps/CetakStep';
import { SchoolIdentityModal } from './rpp/components/SchoolIdentityModal';
import { GuidelineModal } from './rpp/components/GuidelineModal';
import { AiRefineModal } from './rpp/components/AiRefineModal';
import { RppTableEditorModal } from './rpp/components/RppTableEditorModal';
import { ExcelGuideAndAiPromptModal } from './rpp/components/ExcelGuideAndAiPromptModal';
import { AppFooter } from './workflow/AppFooter';
import { DonasiPage } from './workflow/DonasiPage';
import { WelcomeModal } from './workflow/WelcomeModal';

/**
 * Perangkat Ajar Terpadu — satu aplikasi dengan alur ATP → Materi → RPP → Cetak.
 * Seluruh state hidup di useWorkspace; tiap langkah hanya menampilkan dan mengubahnya.
 */
export default function App() {
  const ws = useWorkspace();
  const ADA_DONASI = () => typeof window !== 'undefined' && window.location.hash === '#donasi';
  const [showDonasi, setShowDonasi] = useState(ADA_DONASI);

  // Halaman donasi punya entri riwayat sendiri: gestur/tombol kembali menutup donasi dan kembali ke beranda,
  // bukan keluar dari aplikasi.
  const bukaDonasi = () => {
    if (!ADA_DONASI()) window.history.pushState({ donasi: true }, '', '#donasi');
    setShowDonasi(true);
    window.scrollTo({ top: 0 });
  };
  const tutupDonasi = () => {
    if (ADA_DONASI()) {
      // popstate di bawah yang menutup tampilan
      window.history.back();
    } else {
      setShowDonasi(false);
    }
    window.scrollTo({ top: 0 });
  };

  // Tautan langsung /#donasi: sisipkan beranda di bawahnya agar "kembali" mendarat di beranda
  useEffect(() => {
    if (ADA_DONASI() && !(window.history.state && window.history.state.donasi)) {
      const base = window.location.pathname + window.location.search;
      window.history.replaceState(null, '', base);
      window.history.pushState({ donasi: true }, '', '#donasi');
    }
    const onPop = () => setShowDonasi(ADA_DONASI());
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onPop);
    };
  }, []);

  return (
    <div className="rt-skin min-h-screen bg-[#fcfbfa] text-neutral-900 flex flex-col">
      {/* Notifikasi */}
      {ws.notification && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 z-[60] max-w-[min(28rem,calc(100vw-2rem))] bg-[#080B14] text-white border border-[#2c2c32] px-4 py-3 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,.25)] text-xs font-medium flex items-center gap-2 no-print"
        >
          <Check className="w-4 h-4 text-[#38BDF8] shrink-0" />
          <span>{ws.notification}</span>
        </div>
      )}

      <Stepper ws={ws} onBeforeNavigate={tutupDonasi} />

      {showDonasi ? (
        <DonasiPage onBack={tutupDonasi} />
      ) : (
        <>
          {ws.step === 'atp' && <AtpStep ws={ws} />}
          {ws.step === 'materi' && <MateriStep ws={ws} />}
          {ws.step === 'rpp' && <RppStep ws={ws} />}
          {ws.step === 'cetak' && <CetakStep ws={ws} />}
        </>
      )}

      <AppFooter onOpenDonasi={bukaDonasi} />

      {/* Pemakaian pertama (aplikasi kosong): pilih isi manual atau data bawaan SMK Muhammadiyah Bawang */}
      <WelcomeModal
        isOpen={ws.showWelcome}
        onManual={() => {
          ws.dismissWelcome();
          ws.setIsIdentityModalOpen(true);
        }}
        onPreset={() => {
          ws.handleUsePresetSekolah();
          ws.dismissWelcome();
          ws.setIsIdentityModalOpen(true);
        }}
        onSkip={ws.dismissWelcome}
      />

      {/* Modal bersama */}
      <SchoolIdentityModal
        isOpen={ws.isIdentityModalOpen}
        onClose={() => ws.setIsIdentityModalOpen(false)}
        identity={ws.identity}
        onSave={ws.handleSaveIdentity}
        onClear={ws.handleClearIdentity}
      />
      <GuidelineModal isOpen={ws.isGuidelineModalOpen} onClose={() => ws.setIsGuidelineModalOpen(false)} />
      {ws.activeModulAjar && (
      <AiRefineModal
        isOpen={ws.isAiRefineModalOpen}
        onClose={() => ws.setIsAiRefineModalOpen(false)}
        modulAjar={ws.activeModulAjar}
        identity={ws.identity}
        onApplyEnrichment={ws.handleApplyEnrichment}
      />
      )}
      <RppTableEditorModal
        isOpen={ws.isRppEditorOpen}
        onClose={() => ws.setIsRppEditorOpen(false)}
        modulList={ws.currentModulAjarList}
        selectedModulIndex={ws.safeModulIndex}
        onSaveModul={ws.handleSaveModulFromEditor}
        identity={ws.identity}
        initialTab={ws.rppEditorInitialTab}
      />
      <ExcelGuideAndAiPromptModal
        isOpen={ws.isExcelGuideModalOpen}
        onClose={() => ws.setIsExcelGuideModalOpen(false)}
        identity={ws.identity}
      />
    </div>
  );
}
