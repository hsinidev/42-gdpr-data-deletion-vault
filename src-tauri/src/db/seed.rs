use rusqlite::{params, Connection, Result};

pub fn seed_initial_dsr(conn: &Connection) -> Result<()> {
    let mut count_stmt = conn.prepare("SELECT COUNT(*) FROM dsr_requests")?;
    let count: i64 = count_stmt.query_row([], |r| r.get(0))?;
    if count > 0 {
        return Ok(());
    }

    let dsrs = vec![
        (
            "DSR-2026-042",
            "privacy_user@domain.de",
            "usr_991823a",
            "gdpr_erasure",
            "2026-08-01",
            "2026-08-31",
            1,
            "pending",
            15
        ),
        (
            "DSR-2026-043",
            "elena.rostova@berlin-tech.io",
            "usr_448102b",
            "gdpr_erasure",
            "2026-08-05",
            "2026-09-04",
            1,
            "pending",
            19
        ),
        (
            "DSR-2026-044",
            "california_resident@sf.org",
            "usr_102934c",
            "ccpa_delete",
            "2026-08-10",
            "2026-09-09",
            1,
            "pending",
            24
        ),
    ];

    for d in dsrs {
        conn.execute(
            "INSERT INTO dsr_requests (id, user_email, user_id_string, request_type, received_date, deadline_date, identity_verified, status, days_remaining) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)",
            params![d.0, d.1, d.2, d.3, d.4, d.5, d.6, d.7, d.8],
        )?;
    }

    let datastores = vec![
        ("ds_01", "Primary PostgreSQL (Cluster US-East)", "postgres"),
        ("ds_02", "Redis User Session Cluster", "redis"),
        ("ds_03", "AWS S3 User Avatars & Documents", "s3"),
        ("ds_04", "Stripe Customer & Payment Profile", "stripe"),
    ];

    for ds in datastores {
        conn.execute(
            "INSERT INTO datastore_targets (id, name, store_type) VALUES (?1, ?2, ?3)",
            params![ds.0, ds.1, ds.2],
        )?;
    }

    Ok(())
}
