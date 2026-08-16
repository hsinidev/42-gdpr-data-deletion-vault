import React from 'react';
import { ShieldCheck, FileCheck, Download, Key, Lock, ArrowRight } from 'lucide-react';
import { DsrRequest } from '../types/ipc';

interface RightCertificateVaultProps {
  request: DsrRequest;
}

export const RightCertificateVault: React.FC<RightCertificateVaultProps> = ({
  request,
}) => {
  return (
    <div className="w-[380px] bg-[#090f1a] border-l border-[#1c2d4a] flex flex-col shrink-0 overflow-y-auto p-5 space-y-6">
      {/* Certificate of Destruction Card */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#06b6d4]">
            <FileCheck className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Certificate of Destruction</h3>
          </div>
          <span className="text-xs font-mono text-[#10b981]">Ed25519 Signed</span>
        </div>

        <div className="p-4 bg-[#111c2e] border border-[#1c2d4a] rounded-xl space-y-3 text-xs">
          <div className="flex items-center justify-between font-mono">
            <span className="text-[#94a3b8]">Certificate ID:</span>
            <span className="text-white font-bold">CERT-GDPR-2026</span>
          </div>

          <div className="flex items-center justify-between font-mono">
            <span className="text-[#94a3b8]">Algorithm:</span>
            <span className="text-[#38bdf8]">Ed25519-SHA512</span>
          </div>

          <div className="pt-2 border-t border-[#1c2d4a] space-y-1">
            <span className="text-[10px] uppercase font-mono text-[#94a3b8]">Cryptographic Signature Hash</span>
            <div className="p-2 bg-[#04060a] rounded-lg border border-[#1c2d4a] text-[10px] font-mono text-[#06b6d4] break-all leading-tight">
              3a8f9c1b4e7d2a5f6e8b0c2d4e6f8a0b1c3d5e7f9a1b3c5d7e9f1a3b5c7d9e1f
            </div>
          </div>
        </div>
      </div>

      {/* Audit Defense Downloads */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-white">Legal Compliance Export</h4>

        <button
          onClick={() => alert(`Generated Official GDPR Certificate of Destruction PDF for ${request.user_email}.`)}
          className="w-full py-2.5 px-4 bg-[#111c2e] hover:bg-[#1c2d4a] text-[#06b6d4] text-xs font-semibold rounded-xl border border-[#1c2d4a] flex items-center justify-between transition-all cursor-pointer"
        >
          <span>Download PDF Destruction Certificate</span>
          <Download className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
