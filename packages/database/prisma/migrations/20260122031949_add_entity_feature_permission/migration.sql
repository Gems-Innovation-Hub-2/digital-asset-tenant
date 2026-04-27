-- CreateTable
CREATE TABLE "EntityFeaturePermission" (
    "id" TEXT NOT NULL,
    "entityFeatureId" TEXT NOT NULL,
    "permissionId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,
    "deletedAt" TIMESTAMP(3),
    "deletedBy" TEXT,

    CONSTRAINT "EntityFeaturePermission_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "EntityFeaturePermission_entityFeatureId_idx" ON "EntityFeaturePermission"("entityFeatureId");

-- CreateIndex
CREATE INDEX "EntityFeaturePermission_permissionId_idx" ON "EntityFeaturePermission"("permissionId");

-- CreateIndex
CREATE UNIQUE INDEX "EntityFeaturePermission_entityFeatureId_permissionId_key" ON "EntityFeaturePermission"("entityFeatureId", "permissionId");

-- AddForeignKey
ALTER TABLE "EntityFeaturePermission" ADD CONSTRAINT "EntityFeaturePermission_entityFeatureId_fkey" FOREIGN KEY ("entityFeatureId") REFERENCES "EntityFeature"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EntityFeaturePermission" ADD CONSTRAINT "EntityFeaturePermission_permissionId_fkey" FOREIGN KEY ("permissionId") REFERENCES "Permission"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
