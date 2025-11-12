import dotenv from "dotenv";
import { z } from "zod";
dotenv.config();

const Env = z.object({
  PORT: z.string().default("4000"),
  BATCH_MS: z.string().default("40000"),
  JWT_SECRET: z.string().default("dev-secret"),
  CORS_ORIGIN: z.string().default("*")
});
export const env = Env.parse(process.env);