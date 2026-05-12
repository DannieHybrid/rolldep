import { Worker } from "bullmq";
import { Redis } from "ioredis";
import Database from "better-sqlite3";

import { DB_PATH } from "../../../packages/shared/src/dbPath.js";
import { deployOPStack } from "../../../packages/shared/src/chains/op-stack.js";
import { deployOrbit } from "../../../packages/shared/src/chains/orbit.js";

const db = new Database(DB_PATH);

const connection = new Redis({
  maxRetriesPerRequest: null,
});

console.log("Worker booting...");

const worker = new Worker(
  "deployment",
  async (job) => {
    const { id, name, type } = job.data;

    console.log(`Deploying ${type}: ${name}`);

    db.prepare(
      `
      UPDATE rollups
      SET status = ?
      WHERE id = ?
    `
    ).run("deploying", id);

    let rpc = "";

    if (type === "OP_STACK") {
      const result = await deployOPStack(name);
      rpc = result.rpc;
    }

    if (type === "ORBIT") {
      const result = await deployOrbit(name);
      rpc = result.rpc;
    }

    db.prepare(
      `
      UPDATE rollups
      SET status = ?, rpc = ?
      WHERE id = ?
    `
    ).run("active", rpc, id);

    console.log(`Active: ${name}`);

    return {
      success: true,
    };
  },
  {
    connection,
  }
);

worker.on("completed", (job) => {
  console.log(`Job completed: ${job.id}`);
});

worker.on("failed", (job, err) => {
  console.error(`Job failed: ${job?.id}`);
  console.error(err);
});
