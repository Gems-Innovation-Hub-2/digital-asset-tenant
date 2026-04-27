/*
  Warnings:

  - Made the column `endDate` on table `TenantSubscription` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "TenantSubscription" ALTER COLUMN "endDate" SET NOT NULL;
