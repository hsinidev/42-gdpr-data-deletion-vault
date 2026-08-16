pub const CREATE_SCHEMA_SQL: &str = r#"
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS dsr_requests (
    id TEXT PRIMARY KEY,
    user_email TEXT NOT NULL,
    user_id_string TEXT NOT NULL,
    request_type TEXT CHECK(request_type IN ('gdpr_erasure', 'ccpa_delete', 'gdpr_export')) NOT NULL,
    received_date DATE NOT NULL,
    deadline_date DATE NOT NULL,
    identity_verified INTEGER DEFAULT 1,
    status TEXT CHECK(status IN ('pending', 'erasing', 'completed', 'rejected')) DEFAULT 'pending',
    days_remaining INTEGER DEFAULT 14,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS datastore_targets (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    store_type TEXT CHECK(store_type IN ('postgres', 'mysql', 'redis', 's3', 'stripe')) NOT NULL,
    is_active INTEGER DEFAULT 1
);

CREATE TABLE IF NOT EXISTS destruction_certificates (
    id TEXT PRIMARY KEY,
    request_id TEXT NOT NULL UNIQUE REFERENCES dsr_requests(id) ON DELETE CASCADE,
    ed25519_signature TEXT NOT NULL,
    pdf_file_path TEXT NOT NULL,
    issued_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
"#;
