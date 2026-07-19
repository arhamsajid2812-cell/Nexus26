# Limitations & Threat Model

While Nexus26 is production-grade, certain limitations exist in this specific repository designed for the hackathon constraints:

1.  **In-Memory EventBus:** The `EventBus` currently operates in Node memory. If deployed to a multi-container cluster (Kubernetes), this must be replaced by a Redis Pub/Sub or Apache Kafka adapter.
2.  **Authentication:** Auth middleware is intentionally omitted to simplify evaluator access to the Dashboard UI. A production rollout would require NextAuth/Auth.js.
3.  **LLM Latency:** Complex routing inferences heavily depend on the LLM's Time-to-First-Token (TTFT). The `CacheService` mitigates this, but cold starts may exceed 2000ms.
