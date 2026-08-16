import React from 'react';
import { ShieldCheck, Zap, Download, Sliders, Lock, Trash2, Clock, CheckCircle2 } from 'lucide-react';

interface TopVaultRibbonProps {
  activeCount: number;
  totalPurged: number;
  avgTime: number;
  slaPercent: number;
  onPurgeAll: () => void;
  onOpenAISettings: () => void;
}

export const TopVaultRibbon: React.FC<TopVaultRibbonProps> = ({
  activeCount,
  totalPurged,
  avgTime,
  slaPercent,
  onPurgeAll,
  onOpenAISettings,
}) => {
  return (
    <div className="h-[72px] bg-[#090f1a] border-b border-[#1c2d4a] px-6 flex items-center justify-between shrink-0">
      {/* Left: Branding */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-[#06b6d4]/20 border border-[#06b6d4]/50 flex items-center justify-center text-[#06b6d4]">
          <Lock className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-bold text-white text-base tracking-tight">GDPR & PII Eraser Vault</h1>
            <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-[#06b6d4]/20 text-[#38bdf8] border border-[#06b6d4]/30">
              Zero-Knowledge Safe
            </span>
          </div>
          <p className="text-xs text-[#94a3b8] font-mono">
            Article 17 Right-to-be-Forgotten & CCPA Deletion Engine
          </p>
        </div>
      </div>

      {/* Center: Compliance Telemetry */}
      <div className="hidden lg:flex items-center gap-6 bg-[#04060a] px-4 py-2 rounded-lg border border-[#1c2d4a]">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#f59e0b]" />
          <span className="text-xs text-[#94a3b8]">Active DSRs:</span>
          <span className="text-xs font-mono font-bold text-white">{activeCount} requests</span>
        </div>
        <div className="w-[1px] h-4 bg-[#1c2d4a]" />
        <div className="flex items-center gap-2">
          <Trash2 className="w-4 h-4 text-[#10b981]" />
          <span className="text-xs text-[#94a3b8]">PII Purged:</span>
          <span className="text-xs font-mono font-bold text-[#10b981]">
            {totalPurged.toLocaleString('en-US')} records
          </span>
        </div>
        <div className="w-[1px] h-4 bg-[#1c2d4a]" />
        <div className="flex items-center gap-1.5 text-xs text-[#10b981] font-mono font-medium">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>SLA Compliance: {slaPercent}%</span>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={onPurgeAll}
          className="flex items-center gap-2 px-3.5 py-2 bg-[#06b6d4] hover:bg-[#0891b2] text-[#04060a] text-xs font-bold rounded-lg shadow-lg shadow-cyan-950/30 transition-all cursor-pointer active:scale-95"
        >
          <Zap className="w-4 h-4 fill-current" />
          <span>Execute Cascading Purge</span>
        </button>

        <button
          onClick={() => alert('Exported GDPR Regulatory Compliance Audit Manifest (JSON/CSV).')}
          className="flex items-center gap-2 px-3.5 py-2 bg-[#111c2e] hover:bg-[#1c2d4a] text-[#94a3b8] hover:text-white text-xs font-medium rounded-lg border border-[#1c2d4a] transition-all cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export Audit</span>
        </button>

        <button
          onClick={onOpenAISettings}
          className="p-2 bg-[#111c2e] hover:bg-[#1c2d4a] text-[#06b6d4] rounded-lg border border-[#1c2d4a] transition-all cursor-pointer"
          title="AI Model Settings"
        >
          <Sliders className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
