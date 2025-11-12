import http from "http";
import { Server } from "socket.io";
import { app } from "./app";
import { env } from "./lib/env";
import { logger } from "./lib/logger";
import { prisma } from "./lib/prisma";
import { setupWS } from "./ws";

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: env.CORS_ORIGIN },
  transports: ["websocket"]
});

setupWS(io);

server.listen(Number(env.PORT), () => {
  logger.info(`API/WS running on :${env.PORT}`);
});

// graceful shutdown
const shutdown = (sig: string) => {
  logger.info(`${sig} received, closing...`);
  io.close();
  server.close(async () => {
    try {
      await prisma.$disconnect();
    } finally {
      process.exit(0);
    }
  });
};
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
