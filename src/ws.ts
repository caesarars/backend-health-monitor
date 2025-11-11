import { Server } from "socket.io";
import { getBatchedVitals } from "./features/vitals/service";
import { env } from "./lib/env";
import { verifyToken } from "./lib/jwt";
import { logger } from "./lib/logger";

export function setupWS(io: Server) {
  // verify token here...
  io.use((socket, next) => {
    const token = (socket.handshake.auth?.token as string) || 
                (socket.handshake.headers['x-auth-token'] as string) || "";
    try {
        (socket.data as any).user = verifyToken(token); next(); 
    } catch {
        next(new Error("UNAUTHORIZED")); 
    }
  })

  io.on("connection", (socket) => {
    logger.info({ id: socket.id }, "ws connected");
    socket.emit("vitals:update", getBatchedVitals());

    socket.on("alert:ack", (payload) => {
      // TODO: simpan log ACK
      logger.info({ ack: payload }, "alert ack");
    });

    socket.on("disconnect", () => logger.info({ id: socket.id }, "ws disconnected"));
  });

  const batchMs = Number(env.BATCH_MS);
  setInterval(() => {
    io.emit("vitals:update", getBatchedVitals());
  }, batchMs);
}
