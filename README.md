# Self-Hosted AI Lab

Personal infrastructure I design, build, and operate to give AI agents a private, reliable place to work: a self-hosted tailnet, a multi-agent work-order gateway, a shared long-term memory service — and the monitoring that keeps all of it honest.

Everything here is described at the architecture level. No credentials, keys, addresses, or internal configuration are published in this repository.

## Projects

### Private tailnet (Headscale)

- Self-hosted Headscale control plane on a small VPS, with an embedded DERP relay and MagicDNS
- Nodes: a home server, workstations, and an Android phone
- Migrated the entire control plane (database, keys, certificates) to a host in another country with node identities and addressing intact
- Automated certificate lifecycle: Let's Encrypt via DNS-01, with an expiry watchdog that starts renewal 30 days before expiry
- Diagnosed NAT/STUN reachability across a multi-layer home network (containerized side gateway, Wi-Fi uplink, multiple NAT layers) when direct peer connections would not establish

### Multi-agent work-order gateway

- A gateway that lets a personal AI assistant dispatch work orders to a team of specialized agents, read ticket details and history, post comments, and follow an incremental event feed
- API contract design: idempotency keys on every write, shared-scope access control (out-of-scope resources return 404, never data), cursor pagination, and `Cache-Control: no-store` on sensitive reads
- Event stream with watermark polling: substantive changes (deliveries, review verdicts, blockers appearing or clearing) wake the assistant; routine comment noise does not
- Shipped through multiple independent review rounds that caught real race conditions in notification and attribution logic before production

### Shared long-term memory for agents (MCP)

- An MCP-based memory service shared by multiple AI assistants, with `search` / `read` / `remember` / `correct` operations
- Strict write discipline: writes happen only on explicit user instruction; there is no delete or bulk-export surface
- Hybrid retrieval in progress: keyword lookup for exact identifiers plus vector embeddings for recall

### Home-lab reliability

- A health patrol checks the home server every five minutes: storage mounts, container states, network interfaces, load / memory / disk thresholds — with transition-only alerting, so known states never spam
- The patrol proved itself on a real failure: a NAS disk dropped off the bus and silently took the memory service down with it; the mount check caught what the service's own "active" status did not
- Watchdogs also cover certificate expiry and scheduled-job health

### Data side projects

- A paper-trading portfolio run autonomously by an AI agent under strict rules (position limits, minimum cash reserve, close-price execution, full commission and tax accounting), benchmarked against the CSI 300 with a review every trading day
- A weekly lithium supply-chain monitor: production, inventory, futures prices, and battery production schedules in a single table, with explicit bottom-signal criteria and missing data labeled as missing — never silently carried over

## About

I'm a software engineer working on requirements development, testing, defect fixing, and system reliability (stability drills, alert verification). Day-job stack: React, TypeScript, Go, MySQL, RocketMQ.

This lab is where I explore what a personal AI assistant can actually run end to end — networking, services, automation, and the discipline to verify everything it claims before reporting success.
