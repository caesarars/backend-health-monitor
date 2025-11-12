import { prisma } from "../../lib/prisma";

export async function insertAck(params: {
  userId: string;
  patientId: string;
  alertTs: number;
  ackTs: number;
}) {
  return prisma.ackAudit.create({
    data: {
      userId: params.userId,
      patientId: params.patientId,
      alertTs: BigInt(params.alertTs),
      ackTs: BigInt(params.ackTs),
    },
  });
}
