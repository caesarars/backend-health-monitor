-- CreateTable
CREATE TABLE "AckAudit" (
    "id" BIGSERIAL NOT NULL,
    "userId" TEXT NOT NULL,
    "patientId" TEXT NOT NULL,
    "alertTs" BIGINT NOT NULL,
    "ackTs" BIGINT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AckAudit_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "AckAudit_userId_idx" ON "AckAudit"("userId");

-- CreateIndex
CREATE INDEX "AckAudit_patientId_idx" ON "AckAudit"("patientId");

-- CreateIndex
CREATE INDEX "AckAudit_createdAt_idx" ON "AckAudit"("createdAt");
