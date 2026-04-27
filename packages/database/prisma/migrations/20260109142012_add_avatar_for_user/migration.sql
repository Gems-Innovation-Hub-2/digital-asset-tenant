-- DropIndex
DROP INDEX "Attachment_fileKey_id_idx";

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "attachmentId" TEXT;

-- CreateIndex
CREATE INDEX "Attachment_isPublic_idx" ON "Attachment"("isPublic");

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_attachmentId_fkey" FOREIGN KEY ("attachmentId") REFERENCES "Attachment"("id") ON DELETE SET NULL ON UPDATE CASCADE;
