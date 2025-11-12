import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import { snapshot } from "./features/vitals/service";
import { env } from "./lib/env";
import { signToken } from "./lib/jwt";
import { registry } from "./lib/metrics";
import { prisma } from "./lib/prisma";
import { requireAuth } from "./middlewares/auth";

export const app = express();
const limiter = rateLimit({ windowMs: 60_000, max: 60 });
app.use(cors({ origin: env.CORS_ORIGIN }));
app.use(express.json());
app.use(limiter)

app.post("/login" , (req,res) => {
    const {username ,password} = req.body ?? {};
    if(!username || !password) return res.status(400).json({error: "Missing Creds!"});
    const token = signToken({sub:username, role: 'nurse'})
    res.json({token})
})

app.get("/api/audit/summary", async (_req, res) => {
  const rows = await prisma.$queryRaw<
    { userId: string; total: bigint; avgMs: number }[]
  >`
    SELECT "userId",
           COUNT(*)::bigint AS total,
           AVG(("ackTs" - "alertTs"))::float8 AS "avgMs"
    FROM "AckAudit"
    GROUP BY "userId"
    ORDER BY total DESC
  `;
  res.json(rows.map(r => ({ userId: r.userId, total: Number(r.total), avgMs: Math.round(r.avgMs) })));
});

app.get("/healthz", (_req, res) => res.json({ ok: true }));
app.get("/metrics", async (_req, res) => {
  res.set("Content-Type", registry.contentType);
  res.end(await registry.metrics());
});
app.get("/api/patients", requireAuth, (_req, res) => res.json(snapshot()));
