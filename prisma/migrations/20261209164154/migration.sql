/*
  Warnings:

  - You are about to drop the column `hashPassword` on the `organization` table. All the data in the column will be lost.
  - You are about to drop the column `organizationName` on the `organization` table. All the data in the column will be lost.
  - Added the required column `organization_name` to the `organization` table without a default value. This is not possible if the table is not empty.
  - Added the required column `password` to the `organization` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "organization" DROP COLUMN "hashPassword",
DROP COLUMN "organizationName",
ADD COLUMN     "organization_name" TEXT NOT NULL,
ADD COLUMN     "password" TEXT NOT NULL;
