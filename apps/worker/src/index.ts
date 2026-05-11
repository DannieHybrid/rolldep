import { Worker } from "bullmq";
import IORedis from "ioredis";
import Database from "better-sqlite3";
import { DB_PATH } from "@shared/dbPath";

const db = new Database(DB_PATH);

const connection = new IORedis({
  maxRetriesPerRequest: null,
});

console.log("Worker booting...");

const worker = new Worker(
  "deployment",
  async (job) => {
    const { id, name } = job.data;

    console.log("📦 Deploying:", name);

    db.prepare("UPDATE rollups SET status = ? WHERE id = ?").run(
      "provisioning",
      id
    );

    await new Promise((r) => setTimeout(r, 1000));

    db.prepare("UPDATE rollups SET status = ? WHERE id = ?").run(
      "deploying",
      id
    );

    await new Promise((r) => setTimeout(r, 2000));

    db.prepare(
      `
      UPDATE rollups 
      SET status = ?, rpc = ?
      WHERE id = ?
    `
    ).run("active", "http://localhost:8545", id);

    console.log("🚀 Active:", name);

    return { success: true };
  },
  { connection }
);
