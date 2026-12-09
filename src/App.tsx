import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { useWorkspace } from './workflow/useWorkspace';
import { Stepper } from './workflow/Stepper';
import { AtpStep } from './workflow/steps/AtpStep';
import { MateriStep } from './workflow/steps/MateriStep';
import { RppStep } from './workflow/steps/RppStep';
import { SchoolIdentityModal } from './rpp/components/SchoolIdentityModal';
import { GuidelineModal } from './rpp/components/GuidelineModal';
import { AiRefineModal } from './rpp/components/AiRefineModal';
import { RppTableEditorModal } from './rpp/components/RppTableEditorModal';
import { ExcelGuideAndAiPromptModal } from './rpp/components/ExcelGuideAndAiPromptModal';
import { AppFooter } from './workflow/AppFooter';
import { DonasiPage } from './workflow/DonasiPage';

/**
 * Perangkat Ajar Terpadu — satu aplikasi dengan alur ATP → Materi → RPP.
 * Seluruh state hidup di useWorkspace; tiap langkah hanya menampilkan dan mengubahnya.
 */
export default function App() {
  const ws = useWorkspace();
  const [showDonasi, setShowDonasi] = useState(
    () => typeof window !== 'undefined' && window.location.hash === '#donasi'
  );

  const bukaDonasi = () => {
    setShowDonasi(true);
    window.history.replaceState(null, '', '#donasi');
    window.scrollTo({ top: 0 });
  };
  const tutupDonasi = () => {
    setShowDonasi(false);
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    window.scrollTo({ top: 0 });
  };

  // Tautan langsung /#donasi tetap berfungsi bila alamat berubah saat aplikasi terbuka
  useEffect(() => {
    const onHash = () => setShowDonasi(window.location.hash === '#donasi');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-neutral-900 flex flex-col font-sans">
      {/* Notifikasi */}
      {ws.notification && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-[60] max-w-[min(28rem,calc(100vw-3rem))] bg-neutral-900 text-white border-2 border-black px-4 py-2.5 rounded-xl shadow-[4px_4px_0px_#000] text-xs font-bold flex items-center gap-2 no-print"
        >
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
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
        </>
      )}

      <AppFooter onOpenDonasi={bukaDonasi} />

      {/* Modal bersama */}
      <SchoolIdentityModal
        isOpen={ws.isIdentityModalOpen}
        onClose={() => ws.setIsIdentityModalOpen(false)}
        identity={ws.identity}
        onSave={ws.handleSaveIdentity}
      />
      <GuidelineModal isOpen={ws.isGuidelineModalOpen} onClose={() => ws.setIsGuidelineModalOpen(false)} />
      <AiRefineModal
        isOpen={ws.isAiRefineModalOpen}
        onClose={() => ws.setIsAiRefineModalOpen(false)}
        modulAjar={ws.activeModulAjar}
        identity={ws.identity}
        onApplyEnrichment={ws.handleApplyEnrichment}
      />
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
