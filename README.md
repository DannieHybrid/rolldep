# Rolldep — L2 Rollup Deployment Platform

Rolldep is a backend system that simulates deploying app-specific Ethereum L2 rollups using a queue-based architecture.

It works like a simplified “Vercel for L2 chains” — you submit a deployment request, it gets queued, processed by a worker, and eventually becomes an active rollup with a mock RPC endpoint.

---

## 🚀 Features

- Deploy rollups via API
- Async job processing with BullMQ + Redis
- Worker-based deployment simulation
- SQLite persistence layer
- Rollup lifecycle tracking

---

## 🧠 Architecture

API → BullMQ Queue → Worker → SQLite DB

- **API (Fastify)**: Accepts deployment requests
- **Queue (BullMQ)**: Manages async jobs
- **Worker**: Simulates deployment steps
- **DB (SQLite)**: Stores rollup state

---

## 📦 Tech Stack

- Node.js (TypeScript)
- Fastify
- BullMQ
- Redis (ioredis)
- better-sqlite3
- pnpm monorepo

---

## ▶️ Running the Project

### Install dependencies

```bash
pnpm install
Start API
pnpm --filter api dev
Start Worker
pnpm --filter worker dev
🧪 API Usage
Deploy a rollup
curl -X POST http://localhost:3000/deploy \
-H "Content-Type: application/json" \
-d '{
  "name": "base-appchain",
  "type": "OP_STACK"
}'
Get all rollups
curl http://localhost:3000/rollups
Get single rollup
curl http://localhost:3000/rollup/<id>
🔄 Rollup Lifecycle

queued → deploying → active

Worker simulates deployment steps and assigns a mock RPC endpoint:

http://localhost:8545
📌 Notes
This is a simulation of L2 deployment infrastructure
Focus is on backend architecture and job orchestration
Real chain deployment logic can be plugged into the worker
```
