/*
  Warnings:

  - You are about to drop the `EntityUserRole` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `OperationUserRole` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TenantUserRole` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `roleId` to the `EntityUser` table without a default value. This is not possible if the table is not empty.
  - Added the required column `roleId` to the `OperationUser` table without a default value. This is not possible if the table is not empty.
  - Added the required column `roleId` to the `TenantUser` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "EntityUserRole" DROP CONSTRAINT "EntityUserRole_entityUserId_fkey";

-- DropForeignKey
ALTER TABLE "EntityUserRole" DROP CONSTRAINT "EntityUserRole_roleId_fkey";

-- DropForeignKey
ALTER TABLE "OperationUserRole" DROP CONSTRAINT "OperationUserRole_operationUserId_fkey";

-- DropForeignKey
ALTER TABLE "OperationUserRole" DROP CONSTRAINT "OperationUserRole_roleId_fkey";

-- DropForeignKey
ALTER TABLE "TenantUserRole" DROP CONSTRAINT "TenantUserRole_roleId_fkey";

-- DropForeignKey
ALTER TABLE "TenantUserRole" DROP CONSTRAINT "TenantUserRole_tenantUserId_fkey";

-- AlterTable
ALTER TABLE "EntityUser" ADD COLUMN     "roleId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "OperationUser" ADD COLUMN     "roleId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "TenantUser" ADD COLUMN     "roleId" TEXT NOT NULL;

-- DropTable
DROP TABLE "EntityUserRole";

-- DropTable
DROP TABLE "OperationUserRole";

-- DropTable
DROP TABLE "TenantUserRole";

-- CreateIndex
CREATE INDEX "EntityUser_roleId_idx" ON "EntityUser"("roleId");

-- CreateIndex
CREATE INDEX "OperationUser_roleId_idx" ON "OperationUser"("roleId");

-- CreateIndex
CREATE INDEX "TenantUser_roleId_idx" ON "TenantUser"("roleId");

-- AddForeignKey
ALTER TABLE "OperationUser" ADD CONSTRAINT "OperationUser_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "OperationRole"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantUser" ADD CONSTRAINT "TenantUser_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "TenantRole"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EntityUser" ADD CONSTRAINT "EntityUser_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "EntityRole"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
