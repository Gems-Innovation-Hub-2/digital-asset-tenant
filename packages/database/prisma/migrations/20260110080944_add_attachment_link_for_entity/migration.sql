/*
  Warnings:

  - You are about to drop the column `logo` on the `Entity` table. All the data in the column will be lost.
  - Added the required column `attachmentId` to the `Entity` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Entity" DROP COLUMN "logo",
ADD COLUMN     "attachmentId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Entity" ADD CONSTRAINT "Entity_attachmentId_fkey" FOREIGN KEY ("attachmentId") REFERENCES "Attachment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
