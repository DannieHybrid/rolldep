import Fastify from "fastify";
import { randomUUID } from "crypto";

import { deploymentQueue } from "./queue.js";
import { db } from "./db.js";

const app = Fastify();

app.get("/health", async () => {
  return { status: "ok" };
});

app.post("/deploy", async (req: any) => {
  const body = req.body;

  const id = randomUUID();

  db.prepare(
    `
    INSERT INTO rollups (id, name, type, status, rpc, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `
  ).run(id, body.name, body.type, "queued", null, new Date().toISOString());

  await deploymentQueue.add("deploy-rollup", {
    id,
    name: body.name,
    type: body.type,
    gasToken: body.gasToken,
    blockTime: body.blockTime,
  });

  return {
    rollupId: id,
    status: "queued",
  };
});

app.get("/rollup/:id", async (req: any) => {
  const rollup = db
    .prepare("SELECT * FROM rollups WHERE id = ?")
    .get(req.params.id);

  return rollup;
});

app.get("/rollups", async () => {
  return db.prepare("SELECT * FROM rollups").all();
});

app.listen({ port: 3000 }).then(() => {
  console.log("API running on 3000");
});
