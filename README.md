# Vault Indigo — GDPR Right-to-be-Forgotten & PII Deletion Vault

<div align="center">

![Application ID](https://img.shields.io/badge/App%20ID-42-green?style=for-the-badge)
![Tauri v2](https://img.shields.io/badge/Tauri-v2.0-orange?style=for-the-badge&logo=tauri)
![Rust Backend](https://img.shields.io/badge/Rust-2021%20Edition-red?style=for-the-badge&logo=rust)
![React 19](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react)
![SQLite WAL](https://img.shields.io/badge/SQLite-Embedded%20WAL-003B57?style=for-the-badge&logo=sqlite)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**Data compliance orchestrator that discovers PII across distributed databases, scrubs customer data per GDPR Article 17, and produces immutable cryptographic audit certificates.**

[Live Documentation](https://hsini.dev) • [Architecture Specification](./SPEC.md) • [Report Issue](https://github.com/hsinidev/42-gdpr-data-deletion-vault/issues)

</div>

---

## ⚡ Overview

**Vault Indigo — GDPR Right-to-be-Forgotten & PII Deletion Vault (`42-gdpr-data-deletion-vault`)** is an enterprise-grade desktop automation application designed for **Data Privacy, Legal Compliance, GDPR/CCPA Data Deletion & Cryptographic Proof**. Built with **Tauri v2**, an embedded **Rust backend**, **SQLite Write-Ahead Logging (`WAL`) local storage**, and a **React 19 + Tailwind CSS** frontend, this workstation operates completely offline with zero external server dependencies, providing sub-millisecond local latency, data privacy, and built-in multi-model AI orchestration (Google Gemini, OpenAI ChatGPT, and local Ollama).

---

## 🎨 Visual Identity & Design System

- **Theme**: Vault Indigo (PII Scrubber Shield & Cryptographic Vault)
- **Base Canvas (`bg-base`)**: `#04050a` — Deep dark desktop background.
- **Surface Elevation (`surface`)**: `#080b14` — High-contrast container cards.
- **Primary Accent (`accent`)**: `#4f46e5` — Focus indicators, active status badges, and telemetry sparklines.
- **Typography**: `Plus Jakarta Sans` & `Inter` for crisp UI controls, paired with `JetBrains Mono` for telemetry values, currency, and IDs.

---

## 🌟 Key Capabilities & Feature Highlights

- 🔍 Automated PII Discovery: Scans databases, log archives, and CSV dumps for emails, phones, and IP addresses.
- 🧹 Cascade Data Scrubber: Safely deletes or anonymizes user records while preserving non-PII financial ledgers.
- 📜 Cryptographic Audit Certificate: Generates SHA-256 signed PDF proof of deletion for Data Protection Officers (DPO).
- ⏱️ 30-Day Legal Deadline Tracker: Real-time countdown clock ensuring requests are satisfied within statutory limits.
- 📦 Zero-Cloud Desktop Host: Embedded SQLite engine running completely on-premise for maximum privacy.

---

## 🏗️ Architecture & Data Flow

```mermaid
graph TD
    A["User Interaction / External Webhooks"] --> B["Tauri v2 Native Rust Core"]
    B --> C["Embedded SQLite WAL Database"]
    C --> D["Fast Query Engine & State Cache"]
    D --> E["Tauri IPC Command Channel"]
    E --> F["React 19 High-Density Operations Canvas"]
    F --> G["Universal Multi-Model AI Engine (Gemini / OpenAI / Ollama)"]
    G --> H["Automated Local Action Execution & Export"]
```

---

## 🗄️ Embedded Database Schema (`rusqlite`)

The application persists all state in a local SQLite database utilizing Write-Ahead Logging (`WAL`) mode for concurrent reads and sub-millisecond transactions:

| Table Name | Description |
| :--- | :--- |
| `erasure_requests` | Request IDs, data subject emails, submission dates, legal deadlines, and verification status |
| `scanned_data_sources` | Database names, table targets, matching PII records found, and scrubbing status |
| `deletion_certificates` | Cryptographic SHA-256 hashes, signed DPO certificates, and completion timestamps |
| `compliance_audit_trail` | Immutable audit log tracking every deletion query executed |

---

## 🔌 Tauri v2 Native IPC Command Interface

| Command | Purpose |
| :--- | :--- |
| `fetch_erasure_requests` | Loads active GDPR deletion queue, 30-day countdowns, and data source health |
| `execute_cascade_scrub` | Runs automated PII scrubbing across connected database tables |
| `generate_deletion_certificate` | Compiles cryptographic verification PDF for data subject |

---

## 📦 Dual-Distribution Directory Structure

```text
apps/42-gdpr-data-deletion-vault/dist/
├── desktop/
│   └── 42-gdpr-data-deletion-vault.exe      # Standalone Portable Windows Binary (Embedded SQLite + UI Assets)
└── web/
    ├── index.html          # Minified SPA Web Production Entrypoint
    └── assets/             # Optimized CSS & JavaScript Chunks
```

---

## 🚀 Getting Started & Local Development

### Prerequisites
1. **Node.js & pnpm**: Node.js `v20+` and pnpm `v9+` (`npm install -g pnpm`)
2. **Rust Toolchain**: `rustup default stable-x86_64-pc-windows-msvc`
3. **C++ Build Tools**: Visual Studio 2022 C++ Build Tools (MSVC v143)
4. **WebView2 Runtime**: Installed natively on Windows 10/11

### 1. Launch in Development Mode
```bash
# From the repository root
pnpm --filter @apps/42-gdpr-data-deletion-vault dev

# Or launch with Tauri native desktop window
pnpm --filter @apps/42-gdpr-data-deletion-vault tauri dev
```

### 2. Build Web Distribution (VPS / Cloud Hosting)
```bash
pnpm --filter @apps/42-gdpr-data-deletion-vault build
# Output will be located in apps/42-gdpr-data-deletion-vault/dist/web/
```

### 3. Build Standalone Portable Desktop Executable
```bash
pnpm --filter @apps/42-gdpr-data-deletion-vault exec tauri build --no-bundle
# Output standalone executable will be located in apps/42-gdpr-data-deletion-vault/dist/desktop/42-gdpr-data-deletion-vault.exe
```

---

## 🧠 Universal Multi-Model AI Engine

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

1. **Google Gemini**: High-speed cloud reasoning via `gemini-1.5-flash` or `gemini-1.5-pro`.
2. **OpenAI ChatGPT**: Flagship cloud reasoning via `gpt-4o-mini` or `gpt-4o`.
3. **Local Ollama (100% Offline & Private)**: Local LLM inference via `http://localhost:11434` (`llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`) for zero-token cost and complete privacy.

---

## 🛡️ License & Author

- **Author**: HSINI MOHAMED (<contact@hsini.dev>)
- **Repository**: [https://github.com/hsinidev/42-gdpr-data-deletion-vault](https://github.com/hsinidev/42-gdpr-data-deletion-vault)
- **License**: MIT License — Free for commercial and private use.
