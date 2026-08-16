export interface DsrRequest {
  id: string;
  user_email: string;
  user_id_string: string;
  request_type: 'gdpr_erasure' | 'ccpa_delete' | 'gdpr_export';
  received_date: string;
  deadline_date: string;
  identity_verified: boolean;
  status: 'pending' | 'erasing' | 'completed' | 'rejected';
  days_remaining: number;
}

export interface VaultOverviewData {
  requests: DsrRequest[];
  total_purged_records: number;
  active_dsr_count: number;
  avg_purge_time_seconds: number;
  compliance_sla_percent: number;
}
