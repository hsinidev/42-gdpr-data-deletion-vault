import React from 'react';
import { Trash2, CheckCircle2, ShieldCheck, Database, Layers, FileCheck, ArrowRight } from 'lucide-react';
import { DsrRequest } from '../types/ipc';

interface CenterPurgeStudioProps {
  request: DsrRequest;
  onExecutePurge: (requestId: string) => void;
}

export const CenterPurgeStudio: React.FC<CenterPurgeStudioProps> = ({
  request,
  onExecutePurge,
}) => {
  const isCompleted = request.status === 'completed';

  const datastores = [
    { name: 'Primary PostgreSQL Database', action: 'Cascading Hard-Delete (users, profiles, orders)', status: isCompleted ? '14 Rows Deleted' : 'Targeted', duration: '14ms' },
    { name: 'Redis User Session Cache', action: 'Key Eviction (session:usr_*, auth:*)', status: isCompleted ? '3 Keys Evicted' : 'Targeted', duration: '4ms' },
    { name: 'AWS S3 Asset Bucket', action: 'DeleteObject(s3://avatars/usr_*, s3://docs/*)', status: isCompleted ? '2 Files Deleted' : 'Targeted', duration: '85ms' },
    { name: 'Stripe Payment Profile', action: 'PII Redaction & Account Scrub API', status: isCompleted ? 'Redacted' : 'Targeted', duration: '140ms' },
  ];

  return (
    <div className="flex-1 bg-[#04060a] flex flex-col overflow-y-auto p-6 space-y-6">
      {/* Request Header Hero */}
      <div className="bg-[#090f1a] border border-[#1c2d4a] rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#06b6d4]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-start justify-between relative z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-[#06b6d4] uppercase">{request.id}</span>
              <span className="text-xs font-mono text-[#10b981] font-bold">Article 17 Verified</span>
            </div>
            <h2 className="text-xl font-extrabold text-white mt-1">{request.user_email}</h2>
            <p className="text-xs text-[#94a3b8] font-mono mt-1.5">
              Subject UUID: {request.user_id_string} • Received: {request.received_date} • Deadline: {request.deadline_date}
            </p>
          </div>

          <div className="text-right">
            <div className="text-[10px] text-[#94a3b8] uppercase font-mono">Erasure Target Datastores</div>
            <div className="text-2xl font-mono font-bold text-[#06b6d4]">
              4 Systems
            </div>
          </div>
        </div>
      </div>

      {/* Cascading Purge Progress Grid */}
      <div className="bg-[#090f1a] border border-[#1c2d4a] rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#06b6d4]">
            <Layers className="w-4 h-4" />
            <h3 className="font-bold text-sm text-white">Cascading Datastore Purge Pipeline</h3>
          </div>
          <span className="text-xs font-mono text-[#10b981]">Verification: Zero PII Residue</span>
        </div>

        <div className="space-y-3">
          {datastores.map((ds, idx) => (
            <div
              key={idx}
              className="p-4 bg-[#111c2e] border border-[#1c2d4a] rounded-xl flex items-center justify-between"
            >
              <div>
                <div className="font-bold text-xs text-white">{ds.name}</div>
                <div className="text-[11px] font-mono text-[#94a3b8] mt-0.5">{ds.action}</div>
              </div>

              <div className="text-right">
                <div className="text-xs font-mono font-bold text-[#06b6d4]">{ds.status}</div>
                <span className="text-[10px] font-mono text-[#10b981] flex items-center gap-0.5 justify-end">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{ds.duration}</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-[#1c2d4a]">
          <span className="text-xs font-mono text-[#94a3b8]">
            Ed25519 cryptographic destruction proof will be generated automatically.
          </span>

          <button
            onClick={() => onExecutePurge(request.id)}
            disabled={isCompleted}
            className={`px-5 py-2.5 text-xs font-bold rounded-xl flex items-center gap-2 transition-all cursor-pointer ${
              isCompleted
                ? 'bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/40 cursor-default'
                : 'bg-[#06b6d4] hover:bg-[#0891b2] text-[#04060a] shadow-lg shadow-cyan-950/40'
            }`}
          >
            <Trash2 className="w-4 h-4" />
            <span>{isCompleted ? 'Purge Completed & Certified' : 'Execute Full Cascading Purge'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
