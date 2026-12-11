# LinkBoost — Scalable Database Architecture & Visual Schema

> **Design Goal:** A workspace-first, modular PostgreSQL (Supabase) schema where new features (team collaboration, multiple pages, custom domains, new block types, native checkout, webhooks, and analytics) plug in additively without rewriting existing tables.

---

## 1. High-Level Domain Map

Every tenant-owned resource hangs off **`workspaces`** rather than directly off `users`. This single decision makes solo creators, multi-page setups, and team/agency workspaces use the exact same schema.

```mermaid
flowchart LR
    U["Users (Auth)"] -->|owns / joins| W["Workspaces (Tenant Root)"]

    W --> P["Pages & Custom Domains"]
    P --> B["Modular Blocks & Socials"]
    B --> M["Media & Gated Assets"]

    W --> C["Commerce & Payments"]
    C --> O["Orders & Payouts"]
    B -->|references| C

    P --> L["Leads & Forms"]
    L --> A["Webhooks & Tracking Pixels"]

    P --> E["Source Links & Raw Events"]
    E -->|rolled up into| R["Daily Analytics Rollups"]

    W --> S["Plans, Subscriptions & Referrals"]
    W --> T["Abuse Reports & Audit Logs"]
```

---

## 2. Complete Class / Entity-Relationship Diagram

### 2A. Core Multi-Tenancy, Pages, Blocks & Media

```mermaid
classDiagram
    class users {
        +uuid id PK
        +text email UK
        +text full_name
        +text avatar_url
        +text platform_role
        +boolean onboarding_done
        +timestamptz created_at
    }

    class workspaces {
        +uuid id PK
        +uuid owner_id FK
        +text name
        +text slug UK
        +text status
        +timestamptz created_at
    }

    class workspace_members {
        +uuid workspace_id PK,FK
        +uuid user_id PK,FK
        +text role
        +timestamptz joined_at
    }

    class handle_redirects {
        +text old_slug PK
        +uuid workspace_id FK
        +timestamptz created_at
    }

    class pages {
        +uuid id PK
        +uuid workspace_id FK
        +text slug
        +boolean is_primary
        +text title
        +text bio
        +text category
        +boolean is_published
        +jsonb design_config
        +smallint schema_version
        +timestamptz published_at
    }

    class custom_domains {
        +uuid id PK
        +uuid workspace_id FK
        +uuid page_id FK
        +text domain UK
        +text status
        +timestamptz verified_at
    }

    class blocks {
        +uuid id PK
        +uuid workspace_id FK
        +uuid page_id FK
        +uuid parent_block_id FK
        +text type
        +text kind
        +text layout
        +integer position
        +text title
        +text url
        +uuid product_id FK
        +uuid asset_id FK
        +boolean is_enabled
        +timestamptz starts_at
        +timestamptz ends_at
        +jsonb content
        +smallint schema_version
    }

    class social_links {
        +uuid id PK
        +uuid workspace_id FK
        +uuid page_id FK
        +text platform
        +text url
        +integer position
        +boolean is_enabled
    }

    class media_assets {
        +uuid id PK
        +uuid workspace_id FK
        +text bucket
        +text storage_path
        +text file_name
        +text mime_type
        +bigint size_bytes
        +text visibility
    }

    users "1" --> "*" workspaces : owns
    users "1" --> "*" workspace_members : joins
    workspaces "1" --> "*" workspace_members : has members
    workspaces "1" --> "*" handle_redirects : preserves old slugs
    workspaces "1" --> "*" pages : contains
    workspaces "1" --> "*" media_assets : stores
    pages "1" --> "0..*" custom_domains : mapped to
    pages "1" --> "*" blocks : renders
    pages "1" --> "*" social_links : displays
    blocks "0..1" --> "*" blocks : nests children
    blocks "*" --> "0..1" media_assets : uses thumbnail / gated file
```

---

### 2B. Commerce, Leads, Gated Access & Automations

```mermaid
classDiagram
    class products {
        +uuid id PK
        +uuid workspace_id FK
        +text kind
        +text title
        +integer price_minor
        +text currency
        +text checkout_mode
        +text external_url
        +uuid asset_id FK
        +boolean is_active
        +jsonb metadata
    }

    class payment_profiles {
        +uuid workspace_id PK,FK
        +text upi_id
        +text gstin
        +jsonb gateway_links
        +jsonb payout_account
    }

    class orders {
        +uuid id PK
        +uuid workspace_id FK
        +uuid page_id FK
        +uuid product_id FK
        +text buyer_email
        +integer amount_minor
        +integer platform_fee_minor
        +text currency
        +text status
        +text provider
        +text source_tag
        +timestamptz created_at
    }

    class leads {
        +uuid id PK
        +uuid workspace_id FK
        +uuid page_id FK
        +uuid block_id FK
        +text name
        +text email
        +text phone
        +text consent_text
        +text status
        +text source_tag
        +jsonb responses
        +timestamptz created_at
    }

    class file_access_grants {
        +uuid id PK
        +uuid workspace_id FK
        +uuid asset_id FK
        +uuid lead_id FK
        +timestamptz expires_at
        +timestamptz created_at
    }

    class webhook_endpoints {
        +uuid id PK
        +uuid workspace_id FK
        +text url
        +text secret_hash
        +text[] events
        +boolean is_enabled
    }

    class tracking_pixels {
        +uuid id PK
        +uuid workspace_id FK
        +uuid page_id FK
        +text provider
        +text pixel_id
        +boolean is_enabled
    }

    products "1" --> "*" orders : purchased in
    leads "1" --> "*" file_access_grants : unlocks
```

---

### 2C. Source Attribution, Partitioned Analytics, Billing & Moderation

```mermaid
classDiagram
    class source_links {
        +uuid id PK
        +uuid workspace_id FK
        +uuid page_id FK
        +text tag
        +text platform
        +text label
    }

    class page_events {
        +uuid id PK
        +uuid workspace_id
        +uuid page_id
        +uuid block_id
        +text event_type
        +text source_tag
        +text ip_hash
        +text device_type
        +text country_code
        +jsonb metadata
        +timestamptz created_at PK
    }

    class analytics_daily_rollups {
        +date day PK
        +uuid workspace_id FK
        +uuid page_id PK,FK
        +uuid block_id PK
        +text source_tag PK
        +integer views
        +integer unique_views
        +integer clicks
        +integer leads
        +integer orders
        +bigint revenue_minor
    }

    class plans {
        +text id PK
        +text name
        +integer price_inr_minor
        +jsonb limits
    }

    class subscriptions {
        +uuid id PK
        +uuid workspace_id UK,FK
        +text plan_id FK
        +text status
        +timestamptz trial_ends_at
        +timestamptz current_period_end
    }

    class referrals {
        +uuid id PK
        +uuid referrer_workspace_id FK
        +uuid referred_workspace_id UK,FK
        +text status
    }

    class abuse_reports {
        +uuid id PK
        +uuid target_workspace_id FK
        +text target_username
        +text reason
        +text status
    }

    class admin_audit_logs {
        +uuid id PK
        +uuid admin_id FK
        +text action
        +text target_type
        +text target_id
        +jsonb metadata
    }

    plans "1" --> "*" subscriptions : defines limits for
    page_events ..> analytics_daily_rollups : aggregated into
```

---

## 3. End-to-End Data Flow (Visitor → Lead → Analytics)

```mermaid
sequenceDiagram
    actor Visitor
    participant Page as Public Page (/[username]?src=yt-review)
    participant API as Next.js API
    participant DB as PostgreSQL (Supabase)
    participant Storage as Private Storage (gated-files)
    participant Worker as Rollup / Webhook Worker

    Visitor->>Page: Opens link with ?src=yt-review
    Page->>DB: Fetch published page + enabled blocks + socials
    Page-->>API: Async log page_view (ip_hash, source_tag)
    API->>DB: INSERT INTO page_events (partitioned)

    Visitor->>Page: Submits email on Gated PDF block
    Page->>API: POST /api/public/pdf/access
    API->>DB: INSERT INTO leads (consent_text, source_tag)
    API->>DB: INSERT INTO file_access_grants (expires_at = +15m)
    API->>Storage: Create 15-min signed URL
    Storage-->>Visitor: Returns temporary download link

    API-->>DB: INSERT INTO page_events (lead_submit, pdf_open)
    Worker->>DB: Aggregate page_events -> analytics_daily_rollups
    Worker-->>Visitor: Trigger outbound webhook_endpoints (lead.created)
```

---

## 4. Extensibility Cheat Sheet

| Future Feature | Tables Touched | Migration Impact |
|---|---|---|
| **New Block Type** (Poll, Newsletter, UPI Pay) | None (`blocks.kind` + `blocks.content` JSONB) | **0 migrations** |
| **Team / Agency Collaboration** | `workspace_members` | **0 schema changes** |
| **Multi-Page per Creator** | `pages` (already `1:N` with `workspaces`) | **0 schema changes** |
| **Custom Domains** | `custom_domains` | **Already modeled** |
| **Native Checkout & GST Invoices** | `products`, `payment_profiles`, `orders` | **Already modeled** |
| **Scheduled Links / Drops** | `blocks.starts_at`, `blocks.ends_at` | **Already modeled** |
| **Email Broadcasts / Drips** | Add `campaigns` + `campaign_sends` referencing `leads` | **Additive only** |
