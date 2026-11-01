# ModelMeter — Enterprise AI Gateway, ModelOps & FinOps Platform Prompt

Act as a **Principal AI Systems Architect and Enterprise SaaS Platform Designer**.

Your task is to design **ModelMeter** — a modern, provider-agnostic **AI Gateway, Observability, and FinOps Operating System** that helps enterprises manage, secure, route, forecast, and scale AI/LLM services across all applications, teams, and workflows.

- **App Name:** ModelMeter
- **Tagline:** *Measure every token, govern every request, optimize every dollar.*
- **Supported Providers:** OpenAI, Anthropic (Claude), Google Gemini, Meta Llama, Mistral, Cohere, AWS Bedrock, Azure OpenAI, and local/self-hosted models (Ollama, vLLM) via a unified provider-agnostic interface.

---

## Key Strategic Questions ModelMeter Answers

1. **Unified Routing & Efficiency:** Which AI model delivers the optimal balance of quality, latency, and cost for each specific task, and how can we route or fallback automatically?
2. **Security & Governance:** Are employee prompts and internal apps scrubbed for PII, checked for prompt injection, moderated, and restricted to compliance-approved models?
3. **FinOps & Rate Control:** How much are we spending on AI in real time across departments, and how do we enforce token quotas, rate limits, semantic caching, and hard budgets?
4. **Enterprise RAG & Grounding:** How do we safely connect LLM requests to enterprise vector databases, documents, and internal APIs to produce grounded, low-hallucination answers?
5. **Observability & Forecasting:** What will our AI spend and token volume be next month, which workflows cause cost anomalies, and are we meeting production SLAs?

---

## Core Architecture: The 5 AI Gateway Pillars

Design the platform around **five integrated enterprise AI Gateway use cases**:

### 1. Unified Model Access
*Route one unified API interface to multiple AI models and providers.*
- **Ingress:** Web/Mobile Apps, Enterprise Users, AI Copilots & Agents.
- **Gateway Capabilities:** Semantic & cost-aware routing, automatic multi-provider fallback, dynamic model selection, and A/B prompt testing.
- **Egress:** OpenAI, Anthropic, Google Gemini, and Open-Source/Self-Hosted Models.

### 2. Security & Governance
*Apply centralized zero-trust guardrails before requests ever reach a model.*
- **Ingress:** Employees, Internal Apps, Automated Workflows.
- **Gateway Capabilities:** Authentication & RBAC access control, real-time content moderation, automated PII/PHI/secret redaction, jailbreak/prompt-injection defense, and immutable compliance audit logging.
- **Outcome:** Strictly governed, compliance-approved model access (SOC2, GDPR, HIPAA ready).

### 3. Cost & Rate Control (AI FinOps)
*Control spend, token quotas, and traffic across the entire organization.*
- **Ingress:** Engineering Teams, Product Features, High-Volume API Requests.
- **Gateway Capabilities:** Granular token & RPM rate limits, multi-tier budget controls (soft alerts + hard circuit breakers), and semantic response caching (reducing redundant calls by up to 63%).
- **Allocation:** Chargebacks and showbacks across Business Teams, Developer Teams, and Multiple Departments.

### 4. RAG & Enterprise Data Access
*Connect AI safely to internal enterprise knowledge sources.*
- **Ingress:** User Queries & Agentic Workflows.
- **Gateway Capabilities:** Managed retrieval pipelines, Vector DB connectors, document permission filtering, and governed tool/API execution.
- **Outcome:** Grounded, citation-backed answers with near-zero hallucination.

### 5. Observability & Reliability
*Monitor quality, performance, and production reliability at scale.*
- **Ingress:** Production AI Applications & Microservices.
- **Gateway Capabilities:** Real-time metrics & FinOps dashboards, distributed traces & TTFT/P99 latency tracking, continuous LLM-as-a-judge evaluations & quality scoring, and automated retries with cross-region fallbacks.
- **Outcome:** Reliable production AI with guaranteed SLAs, security posture, and unit-economic analytics.

---

## Required Product Design Deliverables

### 1. Product Vision & Hero Value Proposition
- Define how ModelMeter evolves beyond static comparison tables into **compounding AI Decision Infrastructure**.
- Detail the executive and developer value propositions, core differentiators (zero-code eBPF telemetry + <12ms semantic gateway), and defensible data moat.

### 2. Target Personas & Workflows
- **AI Platform & Infrastructure Teams:** Unified gateway routing, fallback orchestration, P95/P99 latency, and model health.
- **Security & Compliance Officers (CISO):** PII redaction policies, approved model registries, prompt injection telemetry, and audit logs.
- **Finance & FinOps Leaders (CFO):** Department chargebacks, cloud commit burn-down, semantic cache savings, and monthly spend forecasting.
- **Engineering Leaders & Developers:** Prompt testing sandbox, TypeScript/Python SDKs, RAG grounding metrics, and CI/CD eval suites.
- **Product Managers & Executives (CTO/CIO):** Feature unit economics (Cost per Useful Response), user satisfaction correlation, and ESG/carbon footprint tracking.

### 3. Data Collection & Gateway Ingestion Architecture
- **Active Mode (AI Gateway / Proxy):** Sub-12ms Rust/Go edge gateway handling auth, PII scrubbing, semantic caching, RAG context injection, and dynamic routing.
- **Passive Mode (Zero-Code eBPF Sensor):** OS-level network telemetry capturing token usage, latency, and provider spend with zero code changes and zero added latency.
- **Event Streaming Pipeline:** Async ingestion via Apache Kafka / Redpanda into stream processors for real-time anomaly detection and budget circuit-breaking.

### 4. Multi-Tenant Data Model Schemas
Provide production-ready relational (PostgreSQL with RLS) and analytical (ClickHouse) schemas for:
- `models_registry` (capabilities, pricing per 1M tokens, context window, safety rating, live status)
- `gateway_requests` (request_id, tenant_id, team_id, app_id, route_policy, cache_hit, latency_ms, status)
- `token_cost_metrics` (prompt_tokens, completion_tokens, cached_tokens, calculated_cost_usd, saved_cost_usd)
- `security_audit_logs` (pii_redacted_count, injection_score, moderation_flag, policy_action)
- `rag_grounding_traces` (vector_db_id, retrieved_chunks, relevance_score, groundedness_score)
- `quality_evaluations` (quality_score, hallucination_rate, toxicity_score, conciseness_ratio, user_feedback)

### 5. Forecasting & Unit-Economics Engine
Detail mathematical models (Time-Series ARIMA/Prophet, Regression, Moving Average Burn-Down) and explicit formulas for:
- **Forecasted Monthly Spend:**
  $$\text{Forecasted Cost} = \sum_{m \in \text{Models}} \left( \text{Daily Avg Tokens}_m \times (1 + g) \times \text{Days}_{\text{remaining}} \times (1 - r_{\text{cache}}) \times \text{Rate}_m \right)$$
- **Token Efficiency & Cost per Useful Response:**
  $$\text{Token Efficiency} = \frac{\text{Quality Score}}{\text{Total Tokens}}, \quad \text{Cost per Useful Response} = \frac{\text{Total Net Spend}}{\text{Successful Grounded Requests}}$$

### 6. Role-Tailored Dashboards & Alerting Automation
- **Executive & FinOps View:** Total spend vs. budget, semantic cache savings, forecasted burn-down, and department allocation.
- **Gateway & Engineering View:** Live request topology, fallback trigger rates, TTFT/TPS latency percentiles, and RAG retrieval latency.
- **Security & Governance View:** Blocked jailbreaks, redacted PII entities, unapproved model attempts, and compliance posture.
- **Automated Circuit Breakers:** Real-time Slack/PagerDuty/Webhook alerts at 50%/80%/100% budget thresholds, runaway loop termination, and automatic downgrade to economical fallback models.

### 7. High-Level System Architecture & Tech Stack
Provide a clean Mermaid architecture diagram and justify the recommended production stack:
- **Edge Gateway & eBPF Agent:** Rust / Go, Envoy, WebAssembly filters
- **Streaming & Caching:** Apache Kafka, Redis + Vector Similarity Cache (Qdrant / pgvector)
- **OLAP & OLTP Storage:** ClickHouse (time-series telemetry), PostgreSQL (multi-tenant control plane with RLS)
- **Frontend & Visualization:** Next.js, TypeScript, Tailwind CSS, WebSockets for real-time telemetry streaming
