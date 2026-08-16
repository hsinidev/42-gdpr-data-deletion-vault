import React from 'react';
import { UserCheck, Clock, CheckCircle2, ShieldAlert } from 'lucide-react';
import { DsrRequest } from '../types/ipc';

interface LeftDsrQueueProps {
  requests: DsrRequest[];
  selectedRequestId: string;
  onSelectRequest: (id: string) => void;
}

export const LeftDsrQueue: React.FC<LeftDsrQueueProps> = ({
  requests,
  selectedRequestId,
  onSelectRequest,
}) => {
  return (
    <div className="w-[460px] bg-[#090f1a] border-r border-[#1c2d4a] flex flex-col shrink-0">
      {/* Header */}
      <div className="p-4 border-b border-[#1c2d4a] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <UserCheck className="w-4 h-4 text-[#06b6d4]" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-white">Data Subject Requests</h2>
        </div>
        <span className="text-xs font-mono text-[#94a3b8]">{requests.length} Open DSRs</span>
      </div>

      {/* Request List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {requests.map((dsr) => {
          const isSelected = dsr.id === selectedRequestId;
          const isCompleted = dsr.status === 'completed';

          return (
            <div
              key={dsr.id}
              onClick={() => onSelectRequest(dsr.id)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer space-y-2.5 ${
                isSelected
                  ? 'bg-[#111c2e] border-[#06b6d4] shadow-lg shadow-cyan-950/40 translate-x-1'
                  : 'bg-[#111c2e]/60 hover:bg-[#111c2e] border-[#1c2d4a]'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-[#06b6d4] bg-[#06b6d4]/10 px-2 py-0.5 rounded border border-[#06b6d4]/30">
                      {dsr.id}
                    </span>
                    <span className="text-[10px] font-mono text-[#38bdf8] uppercase">
                      {dsr.request_type.replace('_', ' ')}
                    </span>
                  </div>
                  <h3 className="font-bold text-white text-xs leading-snug mt-1 max-w-[240px] truncate">
                    {dsr.user_email}
                  </h3>
                </div>

                <div className="text-right">
                  {isCompleted ? (
                    <span className="text-[10px] font-mono text-[#10b981] font-bold flex items-center gap-0.5 justify-end">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Erased & Certified</span>
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono text-[#f59e0b] font-bold flex items-center gap-0.5 justify-end">
                      <Clock className="w-3 h-3" />
                      <span>{dsr.days_remaining}d Left</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Verified Identity Badge */}
              <div className="bg-[#04060a] p-2 rounded-lg border border-[#1c2d4a] flex items-center justify-between text-[11px] font-mono">
                <span className="text-[#94a3b8]">User ID: {dsr.user_id_string}</span>
                <span className="text-[#10b981] flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>ID Confirmed</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
