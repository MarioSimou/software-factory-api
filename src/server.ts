import Bun from "bun";

const PORT = Bun.env.PORT ?? "3000";
const hostname = Bun.env.HOSTNAME;
const port = parseInt(PORT);

const server = Bun.serve({
  port,
  hostname,
  routes: {
    "/api/v1/ping": () => new Response("pong"),
  },
  fetch() {
    return new Response("Not found", { status: 404 });
  },
});

console.log(`Listening on ${server.url}`);
