/*
  Warnings:

  - You are about to drop the column `url` on the `Entity` table. All the data in the column will be lost.
  - The `status` column on the `Entity` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the column `entityId` on the `Permission` table. All the data in the column will be lost.
  - You are about to drop the column `type` on the `Permission` table. All the data in the column will be lost.
  - The `status` column on the `Permission` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the column `imageUrl` on the `User` table. All the data in the column will be lost.
  - The `status` column on the `User` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the `Policy` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `PolicyPermission` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `UserEntity` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `UserEntityPermission` table. If the table is not empty, all the data it contains will be lost.
  - Made the column `isPublic` on table `Attachment` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `tenantId` to the `Entity` table without a default value. This is not possible if the table is not empty.
  - Added the required column `scope` to the `Permission` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "UserStatus" AS ENUM ('DRAFT', 'PENDING', 'ACTIVE', 'SUSPENDED', 'DELETED');

-- CreateEnum
CREATE TYPE "TenantStatus" AS ENUM ('DRAFT', 'ACTIVE', 'SUSPENDED', 'DELETED');

-- CreateEnum
CREATE TYPE "EntityStatus" AS ENUM ('DRAFT', 'ACTIVE', 'SUSPENDED', 'DELETED');

-- CreateEnum
CREATE TYPE "FeatureStatus" AS ENUM ('DRAFT', 'ACTIVE', 'INACTIVE', 'DEPRECATED', 'DELETED');

-- CreateEnum
CREATE TYPE "PermissionStatus" AS ENUM ('DRAFT', 'ACTIVE', 'INACTIVE', 'DEPRECATED', 'DELETED');

-- CreateEnum
CREATE TYPE "PermissionScope" AS ENUM ('OPERATION', 'TENANT', 'ENTITY');

-- CreateEnum
CREATE TYPE "OperationUserStatus" AS ENUM ('DRAFT', 'ACTIVE', 'SUSPENDED', 'DELETED');

-- CreateEnum
CREATE TYPE "OperationRoleStatus" AS ENUM ('DRAFT', 'ACTIVE', 'INACTIVE', 'DELETED');

-- CreateEnum
CREATE TYPE "TenantUserStatus" AS ENUM ('DRAFT', 'ACTIVE', 'SUSPENDED', 'DELETED');

-- CreateEnum
CREATE TYPE "TenantRoleStatus" AS ENUM ('DRAFT', 'ACTIVE', 'INACTIVE', 'DELETED');

-- CreateEnum
CREATE TYPE "TenantFeatureStatus" AS ENUM ('ACTIVE', 'INACTIVE', 'SUSPENDED', 'DELETED');

-- CreateEnum
CREATE TYPE "EntityUserStatus" AS ENUM ('DRAFT', 'ACTIVE', 'SUSPENDED', 'DELETED');

-- CreateEnum
CREATE TYPE "EntityRoleStatus" AS ENUM ('DRAFT', 'ACTIVE', 'INACTIVE', 'DELETED');

-- CreateEnum
CREATE TYPE "EntityFeatureStatus" AS ENUM ('ACTIVE', 'INACTIVE', 'SUSPENDED', 'DELETED');

-- DropForeignKey
ALTER TABLE "Entity" DROP CONSTRAINT "Entity_attachmentId_fkey";

-- DropForeignKey
ALTER TABLE "Permission" DROP CONSTRAINT "Permission_entityId_fkey";

-- DropForeignKey
ALTER TABLE "Policy" DROP CONSTRAINT "Policy_entityId_fkey";

-- DropForeignKey
ALTER TABLE "PolicyPermission" DROP CONSTRAINT "PolicyPermission_permissionId_fkey";

-- DropForeignKey
ALTER TABLE "PolicyPermission" DROP CONSTRAINT "PolicyPermission_policyId_fkey";

-- DropForeignKey
ALTER TABLE "UserEntity" DROP CONSTRAINT "UserEntity_entityId_fkey";

-- DropForeignKey
ALTER TABLE "UserEntity" DROP CONSTRAINT "UserEntity_userId_fkey";

-- DropForeignKey
ALTER TABLE "UserEntityPermission" DROP CONSTRAINT "UserEntityPermission_permissionId_fkey";

-- DropForeignKey
ALTER TABLE "UserEntityPermission" DROP CONSTRAINT "UserEntityPermission_userEntityId_fkey";

-- AlterTable
ALTER TABLE "Attachment" ALTER COLUMN "isPublic" SET NOT NULL;

-- AlterTable
ALTER TABLE "Entity" DROP COLUMN "url",
ADD COLUMN     "tenantId" TEXT NOT NULL,
DROP COLUMN "status",
ADD COLUMN     "status" "EntityStatus" NOT NULL DEFAULT 'ACTIVE',
ALTER COLUMN "attachmentId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Permission" DROP COLUMN "entityId",
DROP COLUMN "type",
ADD COLUMN     "featureId" TEXT,
ADD COLUMN     "scope" "PermissionScope" NOT NULL,
DROP COLUMN "status",
ADD COLUMN     "status" "PermissionStatus" NOT NULL DEFAULT 'ACTIVE';

-- AlterTable
ALTER TABLE "User" DROP COLUMN "imageUrl",
DROP COLUMN "status",
ADD COLUMN     "status" "UserStatus" NOT NULL DEFAULT 'PENDING';

-- DropTable
DROP TABLE "Policy";

-- DropTable
DROP TABLE "PolicyPermission";

-- DropTable
DROP TABLE "UserEntity";

-- DropTable
DROP TABLE "UserEntityPermission";

-- CreateTable
CREATE TABLE "Tenant" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "tenantKey" TEXT NOT NULL,
    "description" TEXT,
    "status" "TenantStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,
    "deletedAt" TIMESTAMP(3),
    "deletedBy" TEXT,
    "attachmentId" TEXT,

    CONSTRAINT "Tenant_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Feature" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "featureKey" TEXT NOT NULL,
    "description" TEXT,
    "status" "FeatureStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,
    "deletedAt" TIMESTAMP(3),
    "deletedBy" TEXT,
    "attachmentId" TEXT,

    CONSTRAINT "Feature_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OperationUser" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "status" "OperationUserStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,
    "deletedAt" TIMESTAMP(3),
    "deletedBy" TEXT,

    CONSTRAINT "OperationUser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OperationRole" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "roleKey" TEXT NOT NULL,
    "description" TEXT,
    "status" "OperationRoleStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,
    "deletedAt" TIMESTAMP(3),
    "deletedBy" TEXT,

    CONSTRAINT "OperationRole_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OperationRolePermission" (
    "id" TEXT NOT NULL,
    "roleId" TEXT NOT NULL,
    "permissionId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,
    "deletedAt" TIMESTAMP(3),
    "deletedBy" TEXT,

    CONSTRAINT "OperationRolePermission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OperationUserRole" (
    "id" TEXT NOT NULL,
    "operationUserId" TEXT NOT NULL,
    "roleId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,
    "deletedAt" TIMESTAMP(3),
    "deletedBy" TEXT,

    CONSTRAINT "OperationUserRole_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TenantUser" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "status" "TenantUserStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,
    "deletedAt" TIMESTAMP(3),
    "deletedBy" TEXT,

    CONSTRAINT "TenantUser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TenantRole" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "roleKey" TEXT NOT NULL,
    "description" TEXT,
    "status" "TenantRoleStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,
    "deletedAt" TIMESTAMP(3),
    "deletedBy" TEXT,

    CONSTRAINT "TenantRole_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TenantRolePermission" (
    "id" TEXT NOT NULL,
    "roleId" TEXT NOT NULL,
    "permissionId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,
    "deletedAt" TIMESTAMP(3),
    "deletedBy" TEXT,

    CONSTRAINT "TenantRolePermission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TenantUserRole" (
    "id" TEXT NOT NULL,
    "tenantUserId" TEXT NOT NULL,
    "roleId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,
    "deletedAt" TIMESTAMP(3),
    "deletedBy" TEXT,

    CONSTRAINT "TenantUserRole_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TenantFeature" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "featureId" TEXT NOT NULL,
    "status" "TenantFeatureStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,
    "deletedAt" TIMESTAMP(3),
    "deletedBy" TEXT,

    CONSTRAINT "TenantFeature_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TenantFeaturePermission" (
    "id" TEXT NOT NULL,
    "tenantFeatureId" TEXT NOT NULL,
    "permissionId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,
    "deletedAt" TIMESTAMP(3),
    "deletedBy" TEXT,

    CONSTRAINT "TenantFeaturePermission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EntityUser" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "status" "EntityUserStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,
    "deletedAt" TIMESTAMP(3),
    "deletedBy" TEXT,

    CONSTRAINT "EntityUser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EntityRole" (
    "id" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "roleKey" TEXT NOT NULL,
    "description" TEXT,
    "status" "EntityRoleStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,
    "deletedAt" TIMESTAMP(3),
    "deletedBy" TEXT,

    CONSTRAINT "EntityRole_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EntityRolePermission" (
    "id" TEXT NOT NULL,
    "roleId" TEXT NOT NULL,
    "permissionId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,
    "deletedAt" TIMESTAMP(3),
    "deletedBy" TEXT,

    CONSTRAINT "EntityRolePermission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EntityUserRole" (
    "id" TEXT NOT NULL,
    "entityUserId" TEXT NOT NULL,
    "roleId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,
    "deletedAt" TIMESTAMP(3),
    "deletedBy" TEXT,

    CONSTRAINT "EntityUserRole_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EntityFeature" (
    "id" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "featureId" TEXT NOT NULL,
    "status" "EntityFeatureStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,
    "deletedAt" TIMESTAMP(3),
    "deletedBy" TEXT,

    CONSTRAINT "EntityFeature_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Tenant_tenantKey_key" ON "Tenant"("tenantKey");

-- CreateIndex
CREATE INDEX "Tenant_tenantKey_idx" ON "Tenant"("tenantKey");

-- CreateIndex
CREATE UNIQUE INDEX "Feature_featureKey_key" ON "Feature"("featureKey");

-- CreateIndex
CREATE INDEX "Feature_featureKey_idx" ON "Feature"("featureKey");

-- CreateIndex
CREATE UNIQUE INDEX "OperationUser_userId_key" ON "OperationUser"("userId");

-- CreateIndex
CREATE INDEX "OperationUser_userId_idx" ON "OperationUser"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "OperationRole_roleKey_key" ON "OperationRole"("roleKey");

-- CreateIndex
CREATE INDEX "OperationRole_roleKey_idx" ON "OperationRole"("roleKey");

-- CreateIndex
CREATE INDEX "OperationRolePermission_roleId_idx" ON "OperationRolePermission"("roleId");

-- CreateIndex
CREATE INDEX "OperationRolePermission_permissionId_idx" ON "OperationRolePermission"("permissionId");

-- CreateIndex
CREATE UNIQUE INDEX "OperationRolePermission_roleId_permissionId_key" ON "OperationRolePermission"("roleId", "permissionId");

-- CreateIndex
CREATE INDEX "OperationUserRole_operationUserId_idx" ON "OperationUserRole"("operationUserId");

-- CreateIndex
CREATE INDEX "OperationUserRole_roleId_idx" ON "OperationUserRole"("roleId");

-- CreateIndex
CREATE UNIQUE INDEX "OperationUserRole_operationUserId_roleId_key" ON "OperationUserRole"("operationUserId", "roleId");

-- CreateIndex
CREATE INDEX "TenantUser_tenantId_idx" ON "TenantUser"("tenantId");

-- CreateIndex
CREATE INDEX "TenantUser_userId_idx" ON "TenantUser"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "TenantUser_userId_tenantId_key" ON "TenantUser"("userId", "tenantId");

-- CreateIndex
CREATE INDEX "TenantRole_tenantId_idx" ON "TenantRole"("tenantId");

-- CreateIndex
CREATE INDEX "TenantRole_roleKey_idx" ON "TenantRole"("roleKey");

-- CreateIndex
CREATE UNIQUE INDEX "TenantRole_tenantId_roleKey_key" ON "TenantRole"("tenantId", "roleKey");

-- CreateIndex
CREATE INDEX "TenantRolePermission_roleId_idx" ON "TenantRolePermission"("roleId");

-- CreateIndex
CREATE INDEX "TenantRolePermission_permissionId_idx" ON "TenantRolePermission"("permissionId");

-- CreateIndex
CREATE UNIQUE INDEX "TenantRolePermission_roleId_permissionId_key" ON "TenantRolePermission"("roleId", "permissionId");

-- CreateIndex
CREATE INDEX "TenantUserRole_tenantUserId_idx" ON "TenantUserRole"("tenantUserId");

-- CreateIndex
CREATE INDEX "TenantUserRole_roleId_idx" ON "TenantUserRole"("roleId");

-- CreateIndex
CREATE UNIQUE INDEX "TenantUserRole_tenantUserId_roleId_key" ON "TenantUserRole"("tenantUserId", "roleId");

-- CreateIndex
CREATE INDEX "TenantFeature_tenantId_idx" ON "TenantFeature"("tenantId");

-- CreateIndex
CREATE INDEX "TenantFeature_featureId_idx" ON "TenantFeature"("featureId");

-- CreateIndex
CREATE UNIQUE INDEX "TenantFeature_tenantId_featureId_key" ON "TenantFeature"("tenantId", "featureId");

-- CreateIndex
CREATE INDEX "TenantFeaturePermission_tenantFeatureId_idx" ON "TenantFeaturePermission"("tenantFeatureId");

-- CreateIndex
CREATE INDEX "TenantFeaturePermission_permissionId_idx" ON "TenantFeaturePermission"("permissionId");

-- CreateIndex
CREATE UNIQUE INDEX "TenantFeaturePermission_tenantFeatureId_permissionId_key" ON "TenantFeaturePermission"("tenantFeatureId", "permissionId");

-- CreateIndex
CREATE INDEX "EntityUser_entityId_idx" ON "EntityUser"("entityId");

-- CreateIndex
CREATE INDEX "EntityUser_userId_idx" ON "EntityUser"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "EntityUser_userId_entityId_key" ON "EntityUser"("userId", "entityId");

-- CreateIndex
CREATE INDEX "EntityRole_entityId_idx" ON "EntityRole"("entityId");

-- CreateIndex
CREATE INDEX "EntityRole_roleKey_idx" ON "EntityRole"("roleKey");

-- CreateIndex
CREATE UNIQUE INDEX "EntityRole_entityId_roleKey_key" ON "EntityRole"("entityId", "roleKey");

-- CreateIndex
CREATE INDEX "EntityRolePermission_roleId_idx" ON "EntityRolePermission"("roleId");

-- CreateIndex
CREATE INDEX "EntityRolePermission_permissionId_idx" ON "EntityRolePermission"("permissionId");

-- CreateIndex
CREATE UNIQUE INDEX "EntityRolePermission_roleId_permissionId_key" ON "EntityRolePermission"("roleId", "permissionId");

-- CreateIndex
CREATE INDEX "EntityUserRole_entityUserId_idx" ON "EntityUserRole"("entityUserId");

-- CreateIndex
CREATE INDEX "EntityUserRole_roleId_idx" ON "EntityUserRole"("roleId");

-- CreateIndex
CREATE UNIQUE INDEX "EntityUserRole_entityUserId_roleId_key" ON "EntityUserRole"("entityUserId", "roleId");

-- CreateIndex
CREATE INDEX "EntityFeature_entityId_idx" ON "EntityFeature"("entityId");

-- CreateIndex
CREATE INDEX "EntityFeature_featureId_idx" ON "EntityFeature"("featureId");

-- CreateIndex
CREATE UNIQUE INDEX "EntityFeature_entityId_featureId_key" ON "EntityFeature"("entityId", "featureId");

-- CreateIndex
CREATE INDEX "Attachment_fileKey_idx" ON "Attachment"("fileKey");

-- CreateIndex
CREATE INDEX "Entity_tenantId_idx" ON "Entity"("tenantId");

-- CreateIndex
CREATE INDEX "Entity_entityKey_idx" ON "Entity"("entityKey");

-- CreateIndex
CREATE INDEX "Permission_featureId_idx" ON "Permission"("featureId");

-- CreateIndex
CREATE INDEX "Permission_scope_idx" ON "Permission"("scope");

-- CreateIndex
CREATE INDEX "Permission_permissionKey_idx" ON "Permission"("permissionKey");

-- CreateIndex
CREATE INDEX "UserSession_jwtId_idx" ON "UserSession"("jwtId");

-- AddForeignKey
ALTER TABLE "Tenant" ADD CONSTRAINT "Tenant_attachmentId_fkey" FOREIGN KEY ("attachmentId") REFERENCES "Attachment"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Entity" ADD CONSTRAINT "Entity_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Entity" ADD CONSTRAINT "Entity_attachmentId_fkey" FOREIGN KEY ("attachmentId") REFERENCES "Attachment"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Feature" ADD CONSTRAINT "Feature_attachmentId_fkey" FOREIGN KEY ("attachmentId") REFERENCES "Attachment"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Permission" ADD CONSTRAINT "Permission_featureId_fkey" FOREIGN KEY ("featureId") REFERENCES "Feature"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OperationUser" ADD CONSTRAINT "OperationUser_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OperationRolePermission" ADD CONSTRAINT "OperationRolePermission_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "OperationRole"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OperationRolePermission" ADD CONSTRAINT "OperationRolePermission_permissionId_fkey" FOREIGN KEY ("permissionId") REFERENCES "Permission"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OperationUserRole" ADD CONSTRAINT "OperationUserRole_operationUserId_fkey" FOREIGN KEY ("operationUserId") REFERENCES "OperationUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OperationUserRole" ADD CONSTRAINT "OperationUserRole_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "OperationRole"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantUser" ADD CONSTRAINT "TenantUser_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantUser" ADD CONSTRAINT "TenantUser_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantRole" ADD CONSTRAINT "TenantRole_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantRolePermission" ADD CONSTRAINT "TenantRolePermission_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "TenantRole"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantRolePermission" ADD CONSTRAINT "TenantRolePermission_permissionId_fkey" FOREIGN KEY ("permissionId") REFERENCES "Permission"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantUserRole" ADD CONSTRAINT "TenantUserRole_tenantUserId_fkey" FOREIGN KEY ("tenantUserId") REFERENCES "TenantUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantUserRole" ADD CONSTRAINT "TenantUserRole_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "TenantRole"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantFeature" ADD CONSTRAINT "TenantFeature_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantFeature" ADD CONSTRAINT "TenantFeature_featureId_fkey" FOREIGN KEY ("featureId") REFERENCES "Feature"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantFeaturePermission" ADD CONSTRAINT "TenantFeaturePermission_tenantFeatureId_fkey" FOREIGN KEY ("tenantFeatureId") REFERENCES "TenantFeature"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantFeaturePermission" ADD CONSTRAINT "TenantFeaturePermission_permissionId_fkey" FOREIGN KEY ("permissionId") REFERENCES "Permission"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EntityUser" ADD CONSTRAINT "EntityUser_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EntityUser" ADD CONSTRAINT "EntityUser_entityId_fkey" FOREIGN KEY ("entityId") REFERENCES "Entity"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EntityRole" ADD CONSTRAINT "EntityRole_entityId_fkey" FOREIGN KEY ("entityId") REFERENCES "Entity"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EntityRolePermission" ADD CONSTRAINT "EntityRolePermission_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "EntityRole"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EntityRolePermission" ADD CONSTRAINT "EntityRolePermission_permissionId_fkey" FOREIGN KEY ("permissionId") REFERENCES "Permission"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EntityUserRole" ADD CONSTRAINT "EntityUserRole_entityUserId_fkey" FOREIGN KEY ("entityUserId") REFERENCES "EntityUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EntityUserRole" ADD CONSTRAINT "EntityUserRole_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "EntityRole"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EntityFeature" ADD CONSTRAINT "EntityFeature_entityId_fkey" FOREIGN KEY ("entityId") REFERENCES "Entity"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EntityFeature" ADD CONSTRAINT "EntityFeature_featureId_fkey" FOREIGN KEY ("featureId") REFERENCES "Feature"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
