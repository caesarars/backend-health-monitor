import { z } from "zod";
import { insertAck } from "../features/vitals/ack.repo";

export const AckSchema = z.object({
  id: z.string().min(1),               // patientId
  alertTs: z.number().int().positive() // epoch ms
});

export async function persistAck(userId: string, payload: unknown) {
  const data = AckSchema.parse(payload);
  await insertAck({
    userId,
    patientId: data.id,
    alertTs: data.alertTs,
    ackTs: Date.now(),
  });
}
