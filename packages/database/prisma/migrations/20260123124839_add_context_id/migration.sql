/*
  Warnings:

  - Added the required column `sessionType` to the `UserSession` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "SessionType" AS ENUM ('OPERATION', 'TENANT', 'ENTITY');

-- AlterTable
ALTER TABLE "UserSession" ADD COLUMN     "contextId" TEXT,
ADD COLUMN     "sessionType" "SessionType" NOT NULL;
