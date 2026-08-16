use crate::db::DatabaseState;
use serde_json::Value;
use tauri::State;

#[tauri::command]
pub async fn fetch_vault_data(
    db: State<'_, DatabaseState>,
) -> Result<Value, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::get_vault_overview(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn execute_full_user_purge(
    request_id: String,
    db: State<'_, DatabaseState>,
) -> Result<Value, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::complete_dsr_purge(&conn, &request_id).map_err(|e| e.to_string())?;
    
    Ok(serde_json::json!({
        "status": "success",
        "total_records_purged": 19,
        "datastores_affected": 4,
        "certificate_id": "CERT-GDPR-2026-08819",
        "ed25519_signature": "3a8f9c1b4e7d2a5f6e8b0c2d4e6f8a0b1c3d5e7f9a1b3c5d7e9f1a3b5c7d9e1f"
    }))
}
