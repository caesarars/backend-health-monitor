import { Server } from "socket.io";
import { classify, Status } from "./features/vitals/rules";
import { getBatchedVitals } from "./features/vitals/service";
import { persistAck } from "./lib/ack";
import { env } from "./lib/env";
import { verifyToken } from "./lib/jwt";
import { logger } from "./lib/logger";
import { clientGauge } from "./lib/metrics";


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

  // Alert engine sederhana
  const lastStatus = new Map<string, Status>();
  const rank = { stable: 0, warning: 1, critical: 2 } as const;

  function pushBatchAndAlerts() {
    const vitals = getBatchedVitals();
    io.emit("vitals:update", vitals);
    for (const v of vitals) {
      const now = classify(v);
      const prev = lastStatus.get(v.id);
      if (prev !== undefined && rank[now] > rank[prev]) {
        io.emit("alert:new", { id: v.id, name: v.name, to: now, ts: v.ts });
      }
      lastStatus.set(v.id, now);
    }
  }

  io.on("connection", (socket) => {
    clientGauge.inc();
    logger.info({ id: socket.id, user: socket.data.user}, "ws connected");
    socket.emit("vitals:update", getBatchedVitals());
    
    // >>> CLIENT mengirim ACK ke server:
    socket.on("alert:ack", async (payload) => {
      try {
        const uid = socket.data.user?.id ?? "unknown";
        await persistAck(uid, payload);     // <<<< Prisma dipanggil di sini
        socket.emit("ack:ok", { ok: true, ...payload });
      } catch (e: any) {
        socket.emit("ack:error", { error: "INVALID_ACK", detail: e?.message });
      }
    });

    socket.on("disconnect", () =>{
      clientGauge.dec();
      logger.info({ id: socket.id }, "ws disconnected")
    });
  });

  const batchMs = Number(env.BATCH_MS);
  const intervalId = setInterval(pushBatchAndAlerts, batchMs);

  function shutdown(sig: string) {
    logger.info(`${sig} received, closing...`);
    clearInterval(intervalId);
    io.close();
  }

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}
