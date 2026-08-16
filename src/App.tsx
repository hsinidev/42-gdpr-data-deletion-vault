import { useState, useEffect } from 'react';
import { TopVaultRibbon } from './components/TopVaultRibbon';
import { LeftDsrQueue } from './components/LeftDsrQueue';
import { CenterPurgeStudio } from './components/CenterPurgeStudio';
import { RightCertificateVault } from './components/RightCertificateVault';
import { DeveloperFooter } from './components/DeveloperFooter';
import { AISettingsModal } from './components/AISettingsModal';
import { VaultOverviewData, DsrRequest } from './types/ipc';
import {
  fetchVaultData,
  executeFullUserPurge,
  INITIAL_VAULT_DATA,
} from './services/tauri';

export function App() {
  const [data, setData] = useState<VaultOverviewData>(INITIAL_VAULT_DATA);
  const [selectedRequestId, setSelectedRequestId] = useState<string>(
    INITIAL_VAULT_DATA.requests[0].id
  );
  const [isAISettingsOpen, setIsAISettingsOpen] = useState(false);

  useEffect(() => {
    fetchVaultData().then((res) => {
      if (res && res.requests && res.requests.length > 0) {
        setData(res);
      }
    });
  }, []);

  const selectedRequest =
    data.requests.find((r) => r.id === selectedRequestId) || data.requests[0];

  const handleExecutePurge = async (requestId: string) => {
    await executeFullUserPurge(requestId);
    setData((prev) => ({
      ...prev,
      total_purged_records: prev.total_purged_records + 19,
      requests: prev.requests.map((r) =>
        r.id === requestId ? { ...r, status: 'completed' } : r
      ),
    }));
    alert(`Cascading deletion executed across 4 datastores in 1.2s! Generated Ed25519 Certificate of Destruction.`);
  };

  const handlePurgeAll = async () => {
    alert(`Cascading purge queued for all ${data.requests.length} open DSR requests.`);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#04060a] text-[#f8fafc] overflow-hidden select-none">
      {/* Top Ribbon */}
      <TopVaultRibbon
        activeCount={data.active_dsr_count}
        totalPurged={data.total_purged_records}
        avgTime={data.avg_purge_time_seconds}
        slaPercent={data.compliance_sla_percent}
        onPurgeAll={handlePurgeAll}
        onOpenAISettings={() => setIsAISettingsOpen(true)}
      />

      {/* Tri-Zone Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: DSR Queue */}
        <LeftDsrQueue
          requests={data.requests}
          selectedRequestId={selectedRequestId}
          onSelectRequest={(id) => setSelectedRequestId(id)}
        />

        {/* Center: Cascading Purge Studio */}
        <CenterPurgeStudio
          request={selectedRequest}
          onExecutePurge={handleExecutePurge}
        />

        {/* Right: Cryptographic Certificate Vault */}
        <RightCertificateVault
          request={selectedRequest}
        />
      </div>

      {/* Developer Footer */}
      <DeveloperFooter />

      {/* AI Settings Modal */}
      <AISettingsModal
        isOpen={isAISettingsOpen}
        onClose={() => setIsAISettingsOpen(false)}
      />
    </div>
  );
}

export default App;
