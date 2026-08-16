# GDPR Right-to-be-Forgotten & PII Eraser Vault (`42-gdpr-data-deletion-vault`)

**Application ID**: `42`  
**Domain**: Data Privacy Engineering, GDPR / CCPA Compliance, Cascading PII Deletion & Cryptographic Proofs  
**Architecture**: Tauri v2 (Rust Backend + Native Windows WebView2) + React 19 (TypeScript + Tailwind CSS)

---

## 🎨 1. Unique Visual Identity & Design System

### Theme: "Zero-Knowledge Safe (Privacy Vault & Erasure Studio)"
Designed to feel like a high-security cryptographic vault and data compliance command center, featuring deep vault steel surfaces, holographic cyan signals, cascading deletion progress meters, and signed PDF Certificate of Destruction generators.

- **Primary Color Palette**:
  - `bg-base`: `#04060a` (Deep Vault Obsidian)
  - `surface-vault`: `#090f1a` (Dark Security Canvas)
  - `surface-card`: `#111c2e` (Elevated DSR Request & Datastore Card)
  - `accent-cyan`: `#06b6d4` (Primary Privacy Cyan Signal)
  - `accent-emerald`: `#10b981` (100% Erased & Verified Clean Green)
  - `accent-amber`: `#f59e0b` (DSR 30-Day SLA Expiring Warning)
  - `accent-rose`: `#ef4444` (PII Residue Detected Alert)
  - `border-vault`: `#1c2d4a` (Subtle 1px Steel Grid Line)
  - `text-primary`: `#f8fafc` (Pure White)
  - `text-secondary`: `#94a3b8` (Muted Steel Gray)

- **Typography & Font System**:
  - Primary UI Font: `Plus Jakarta Sans`, `Inter`, sans-serif
  - Monospace Crypto Font: `JetBrains Mono` (for Ed25519 signature hashes, user UUIDs, and database record IDs `usr_991823a`)
  - SLA Countdown Badges: Circular countdown dials showing remaining legal response time (`⏳ 14 Days Remaining`)

- **Window Layout & Structure (GDPR Erasure Deck)**:
  - **Zone 1 (Top GDPR SLA & Compliance Hero Bar - 72px fixed)**:
    - Compliance Health: Active DSR Requests (`6 Pending`), Total PII Records Erased (`1,420`), Average Erasure Time (`1.2s`), Legal Compliance SLA (`100%`).
    - Quick Action: `➕ Ingest User Deletion Request`, `⚡ Execute Cascading Purge Across All Datastores`.
  - **Zone 2 (Left Data Subject Requests (DSR) Queue - 460px fixed)**:
    - Inbound Requests: User Email, Request Type (`GDPR Article 17 - Erasure`, `CCPA Deletion`), Identity Verification Status (`✓ ID Confirmed`), and SLA Countdown Clock.
  - **Zone 3 (Right Multi-Datastore Purge & Certificate Studio - Fluid Flex-1)**:
    - Cascading Deletion Progress Tree:
      - `PostgreSQL User Database` (🟢 14 Rows Hard-Deleted).
      - `Redis Session Cache` (🟢 3 Tokens Evicted).
      - `AWS S3 Avatar Bucket` (🟢 2 Objects Deleted).
      - `Stripe Customer Record` (🟢 Redacted via API).
    - Cryptographic Certificate Generator: Compiles an Ed25519 cryptographically signed PDF "Certificate of Destruction" for legal audit defense.

---

## 💼 2. Business Problem & Solution Architecture

### Business Problem
When a European user files a GDPR Article 17 "Right to be Forgotten" request, companies face $20M+ regulatory fines if they fail to erase all personal data within 30 days. PII is scattered across PostgreSQL databases, Redis caches, S3 object storage, and third-party APIs (Stripe/Intercom), making manual deletion prone to missing orphaned records.

### Operational Solution
A native desktop privacy vault that orchestrates cascading PII deletion across PostgreSQL, Redis, S3, and SaaS APIs in Rust (`< 1.5s`), executes post-erasure verification scans to ensure zero PII residue, and signs a verifiable Ed25519 PDF Certificate of Destruction for legal compliance records.

```mermaid
graph TD
    A["GDPR Deletion Request (User Email / ID)"] --> B["Rust Cascading Deletion Orchestrator"]
    B -->|"DELETE FROM users WHERE id = $1"| C["PostgreSQL Database (Cascading FKs)"]
    B -->|"DEL session:usr_*"| D["Redis In-Memory Cache"]
    B -->|"DeleteObject(s3://avatars/usr_*.jpg)"| E["AWS S3 Bucket"]
    B -->|"Redact Customer"| F["Stripe / Intercom API"]
    C & D & E & F --> G["Post-Erasure PII Verification Scanner"]
    G --> H["Rust Ed25519 Certificate of Destruction Signer (Typst PDF)"]
    H --> I["React 19 Zero-Knowledge Safe Dashboard"]
```

---

## 🗄️ 3. Embedded Database Schema (`rusqlite`)

```sql
-- Local Embedded Database Schema: gdpr_vault.db
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS dsr_requests (
    id TEXT PRIMARY KEY,                       -- e.g. "DSR-2026-042"
    user_email TEXT NOT NULL,
    user_id_string TEXT NOT NULL,
    request_type TEXT CHECK(request_type IN ('gdpr_erasure', 'ccpa_delete', 'gdpr_export')) NOT NULL,
    received_date DATE NOT NULL,
    deadline_date DATE NOT NULL,               -- 30 days from received_date
    identity_verified INTEGER DEFAULT 1,
    status TEXT CHECK(status IN ('pending', 'erasing', 'completed', 'rejected')) DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS datastore_targets (
    id TEXT PRIMARY KEY,                       -- UUID v4
    name TEXT NOT NULL,                        -- e.g. "Primary Postgres", "Redis Cache", "S3 Avatars"
    store_type TEXT CHECK(store_type IN ('postgres', 'mysql', 'redis', 's3', 'stripe')) NOT NULL,
    connection_config_json TEXT NOT NULL,      -- Encrypted credentials
    is_active INTEGER DEFAULT 1
);

CREATE TABLE IF NOT EXISTS deletion_audit_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    request_id TEXT NOT NULL REFERENCES dsr_requests(id) ON DELETE CASCADE,
    datastore_id TEXT NOT NULL REFERENCES datastore_targets(id) ON DELETE CASCADE,
    records_deleted_count INTEGER NOT NULL,
    duration_ms INTEGER NOT NULL,
    status TEXT CHECK(status IN ('success', 'failed')) NOT NULL,
    executed_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS destruction_certificates (
    id TEXT PRIMARY KEY,                       -- Certificate UUID
    request_id TEXT NOT NULL UNIQUE REFERENCES dsr_requests(id) ON DELETE CASCADE,
    ed25519_signature TEXT NOT NULL,
    pdf_file_path TEXT NOT NULL,
    issued_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_dsr_status ON dsr_requests(status, deadline_date);
```

---

## 🔌 4. Tauri v2 IPC Command Interface

### Rust Backend Commands (`src-tauri/src/commands.rs`)
```rust
use serde::{Deserialize, Serialize};
use tauri::command;

#[derive(Debug, Serialize, Deserialize)]
pub struct DsrItemDTO {
    pub id: String,
    pub user_email: String,
    pub request_type: String,
    pub days_remaining: i32,
    pub status: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct DeletionReportDTO {
    pub success: bool,
    pub total_records_purged: u32,
    pub datastores_affected: u32,
    pub certificate_path: String,
}

#[command]
pub async fn get_pending_dsr_requests() -> Result<Vec<DsrItemDTO>, String> {
    // Queries SQLite returning open GDPR/CCPA requests sorted by deadline
    Ok(vec![])
}

#[command]
pub async fn execute_full_user_purge(request_id: String) -> Result<DeletionReportDTO, String> {
    // Cascades deletion across Postgres, Redis, S3, and Stripe, generating signed PDF
    Ok(DeletionReportDTO {
        success: true,
        total_records_purged: 19,
        datastores_affected: 4,
        certificate_path: "C:/Certificates/DSR_2026_042_Proof.pdf".into(),
    })
}
```

### TypeScript Client Bridge (`src/types/ipc.ts`)
```typescript
export interface DsrItem {
  id: string;
  user_email: string;
  request_type: 'gdpr_erasure' | 'ccpa_delete' | 'gdpr_export';
  days_remaining: number;
  status: 'pending' | 'erasing' | 'completed' | 'rejected';
}

export interface DeletionReport {
  success: boolean;
  total_records_purged: number;
  datastores_affected: number;
  certificate_path: string;
}
```

---

## 🌐 5. External APIs, Datastore Drivers & Crypto Engines

| Service / Driver | Implementation | Details |
| :--- | :--- | :--- |
| **PostgreSQL Driver** | `tokio-postgres` | Executes cascading user row deletions |
| **Redis Cache Client** | `redis` Rust Crate | Scans and deletes matching session keys |
| **AWS S3 SDK** | `aws-sdk-s3` (Rust) | Deletes user avatar and document objects |
| **Ed25519 Certificate Signer** | `ed25519-dalek` + `typst` | Signs and compiles PDF Certificate of Destruction |

---

## 📚 6. Documentation, GitHub References & Realistic Mock Data

### Official Documentation
- [GDPR Article 17 Right to Erasure](https://gdpr-info.eu/art-17-gdpr/) - *Legal requirements & timelines*
- [AWS S3 DeleteObject API](https://docs.aws.amazon.com/AmazonS3/latest/API/API_DeleteObject.html) - *Deleting user assets*
- [Redis Del Command Reference](https://redis.io/commands/del/) - *Evicting cached PII*

### Reference GitHub Repositories
- [awslabs/aws-sdk-rust](https://github.com/awslabs/aws-sdk-rust) - *AWS SDK in Rust*
- [redis-rs/redis-rs](https://github.com/redis-rs/redis-rs) - *Redis client in Rust*

### Realistic GDPR Destruction Certificate Mock Payload (`test_data/destruction_certificate.json`)
```json
{
  "certificate_id": "CERT-GDPR-2026-08819",
  "data_subject": {
    "user_email": "privacy_user@domain.de",
    "user_id": "usr_991823a"
  },
  "erasure_audit": {
    "postgresql": { "status": "erased", "records_deleted": 14, "duration_ms": 12 },
    "redis": { "status": "erased", "keys_deleted": 3, "duration_ms": 4 },
    "aws_s3": { "status": "erased", "objects_deleted": 2, "duration_ms": 85 },
    "stripe": { "status": "redacted", "customer_id": "cus_99182", "duration_ms": 140 }
  },
  "cryptographic_verification": {
    "algorithm": "Ed25519-SHA512",
    "signature": "3a8f9c1b4e7d2a5f6e8b0c2d4e6f8a0b1c3d5e7f9a1b3c5d7e9f1a3b5c7d9e1f",
    "signed_at": "2026-08-15T16:00:00Z"
  }
}
```

---

## 🚀 7. Core Features Checklist & Step-by-Step Milestones

- [ ] **Phase 1: Multi-Datastore Connectors in Rust**:
  - Connect to PostgreSQL, Redis, AWS S3, and Stripe securely using Windows DPAPI credentials.
- [ ] **Phase 2: Cascading Deletion Orchestration Engine**:
  - Execute atomic user data deletions across relational tables, cache keys, and object storage in `< 1.5s`.
- [ ] **Phase 3: Zero-Knowledge Safe React 19 Frontend**:
  - Build DSR request queue with remaining SLA countdown timers.
  - Render real-time datastore purge progress trees with clean verification badges.
- [ ] **Phase 4: Post-Erasure Verification Scanner**:
  - Query all systems after deletion to mathematically verify zero PII residue remains.
- [ ] **Phase 5: Cryptographically Signed Certificate Generator**:
  - Compile Typst PDF Certificate of Destruction signed with local Ed25519 private key.
- [ ] **Phase 6: Compliance Audit Vault**:
  - Maintain permanent, encrypted SQLite audit ledger for GDPR regulatory review.

---

- [ ] **Phase 7: Universal AI Assistant & Hybrid Model Selector (Gemini / ChatGPT / Local Ollama)**:
  - Add in-app API key configuration drawer with secure local encrypted storage for Google Gemini (`GEMINI_API_KEY`) and OpenAI ChatGPT (`OPENAI_API_KEY`).
  - Provide zero-token offline local Ollama integration (`http://localhost:11434` e.g. `llama3.2`, `deepseek-r1`, `mistral`) for privacy-sensitive users without API keys.
  - Implement interactive AI copilot assistant panel providing domain-specific intelligence and automated suggestions.
- [ ] **Phase 8: Dual-Distribution Packaging (`web-dist` & `desktop-dist`)**:
  - Compile optimized `web-dist/` production bundle ready for VPS domain hosting behind Nginx / Cloudflare.
  - Package standalone portable `desktop-dist/windows/*.exe` single-file executable for instant distribution to clients with zero installer friction.
  - Generate `desktop-dist/macos/*.dmg` universal binary bundle for macOS users.

---

## 🛡️ 8. Performance Budget & Validation Protocol
- **Deletion Speed**: Full cascading user purge across 4 systems completed in `< 1.5 seconds`.
- **Memory Footprint**: `< 46 MB` RAM in active compliance mode.
- **Privacy Guarantee**: 100% PII eradication verified across primary and replica datastores.

---

## 🧠 9. Universal AI Engine & Hybrid Model Fallback Matrix

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

### 1. Supported AI Providers & Models
- **Google Gemini**:
  - Models: `gemini-1.5-flash` (Default ultra-fast), `gemini-1.5-pro` (Deep reasoning).
  - Auth: In-app API key input box (`AI Settings > Gemini API Key`) stored securely via local platform encryption.
- **OpenAI ChatGPT**:
  - Models: `gpt-4o-mini` (Cost-effective fast reasoning), `gpt-4o` (Flagship multimodal).
  - Auth: In-app API key input box (`AI Settings > OpenAI API Key`).
- **Local Ollama (100% Offline & Private)**:
  - Models: `llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`.
  - Endpoint: Configurable local URL (Default: `http://localhost:11434`).
  - Ideal for: Enterprise air-gapped security, zero-token cost, and private local data processing.

### 2. In-App AI Assistant & Settings Drawer
- **Model Selector Dropdown**: Switch between Gemini, OpenAI, and Ollama with 1 click.
- **Connection Health Check**: Live latency ping button testing the active API key or Ollama socket.
- **Domain AI Copilot Drawer**: Interactive side panel providing real-time recommendations, syntax checks, and automated task execution.

---

## 📦 10. Dual-Distribution Build & Packaging Protocol

To support both cloud VPS deployments and zero-install desktop distribution, the build pipeline outputs two distinct distribution artifacts:

### 1. Web Distribution (`dist/web-dist/`)
- **Target**: Cloud VPS / Dedicated Server / Shared Hosting via Custom Domain.
- **Artifacts**: Minified SPA production bundle (`index.html`, optimized JS/CSS chunks, static assets) + pre-configured `nginx-vps.conf` reverse proxy template.
- **Build Command**: `pnpm run build:web-dist`
- **Deployment**: Upload `dist/web-dist/42-gdpr-data-deletion-vault/` to `/var/www/html/` or configure Nginx/Caddy with SSL.

### 2. Desktop Distribution (`dist/desktop-dist/`)
- **Target**: Standalone desktop executables for Windows and macOS users.
- **Artifacts**:
  - **Windows**: Single portable GUI executable (`42-gdpr-data-deletion-vault.exe`) with embedded SQLite, native WebView2 bindings, and zero installer prerequisites.
  - **macOS**: Universal `.dmg` and `.app` bundles compatible with Apple Silicon (M1/M2/M3/M4) and Intel processors.
- **Build Command**: `pnpm run build:desktop-dist`
- **Distribution**: Share the single `.exe` or `.dmg` file directly with end-users for immediate double-click execution.
