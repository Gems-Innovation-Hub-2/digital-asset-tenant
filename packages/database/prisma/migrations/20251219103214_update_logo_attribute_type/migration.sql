/*
  Warnings:

  - You are about to drop the column `attachmentId` on the `Entity` table. All the data in the column will be lost.
  - Added the required column `logo` to the `Entity` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Entity" DROP CONSTRAINT "Entity_attachmentId_fkey";

-- AlterTable
ALTER TABLE "Entity" DROP COLUMN "attachmentId",
ADD COLUMN     "logo" TEXT NOT NULL;
