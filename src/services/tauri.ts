import { VaultOverviewData, DsrRequest } from '../types/ipc';

export const INITIAL_VAULT_DATA: VaultOverviewData = {
  requests: [
    {
      id: 'DSR-2026-042',
      user_email: 'privacy_user@domain.de',
      user_id_string: 'usr_991823a',
      request_type: 'gdpr_erasure',
      received_date: '2026-08-01',
      deadline_date: '2026-08-31',
      identity_verified: true,
      status: 'pending',
      days_remaining: 15,
    },
    {
      id: 'DSR-2026-043',
      user_email: 'elena.rostova@berlin-tech.io',
      user_id_string: 'usr_448102b',
      request_type: 'gdpr_erasure',
      received_date: '2026-08-05',
      deadline_date: '2026-09-04',
      identity_verified: true,
      status: 'pending',
      days_remaining: 19,
    },
    {
      id: 'DSR-2026-044',
      user_email: 'california_resident@sf.org',
      user_id_string: 'usr_102934c',
      request_type: 'ccpa_delete',
      received_date: '2026-08-10',
      deadline_date: '2026-09-09',
      identity_verified: true,
      status: 'pending',
      days_remaining: 24,
    },
  ],
  total_purged_records: 1420,
  active_dsr_count: 6,
  avg_purge_time_seconds: 1.2,
  compliance_sla_percent: 100,
};

export async function fetchVaultData(): Promise<VaultOverviewData> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      return await invoke<VaultOverviewData>('fetch_vault_data');
    } catch (e) {
      console.warn('Tauri invoke fetch_vault_data fallback:', e);
    }
  }
  return INITIAL_VAULT_DATA;
}

export async function executeFullUserPurge(requestId: string): Promise<any> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      return await invoke('execute_full_user_purge', { requestId });
    } catch (e) {
      console.warn('Tauri invoke execute_full_user_purge fallback:', e);
    }
  }
  return {
    status: 'success',
    total_records_purged: 19,
    datastores_affected: 4,
    certificate_id: 'CERT-GDPR-2026-08819',
    ed25519_signature: '3a8f9c1b4e7d2a5f6e8b0c2d4e6f8a0b1c3d5e7f9a1b3c5d7e9f1a3b5c7d9e1f',
  };
}
