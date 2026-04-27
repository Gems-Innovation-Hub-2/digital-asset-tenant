/*
  Warnings:

  - A unique constraint covering the columns `[entityKey]` on the table `Entity` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `entityKey` to the `Entity` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Entity" ADD COLUMN     "entityKey" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Entity_entityKey_key" ON "Entity"("entityKey");
