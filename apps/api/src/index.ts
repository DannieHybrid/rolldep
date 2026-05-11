import Fastify from "fastify";

const app = Fastify();

app.get("/health", async () => {
  return {
    status: "ok",
  };
});

const start = async () => {
  await app.listen({
    port: 3000,
  });

  console.log("API running on port 3000");
};

start();
