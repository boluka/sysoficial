/*
  Warnings:

  - You are about to drop the column `email` on the `Usuario` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `Usuario` table. All the data in the column will be lost.
  - Added the required column `enrollment` to the `Usuario` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `Usuario` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "Status" AS ENUM ('ATIVO', 'INATIVO');

-- AlterTable
ALTER TABLE "Usuario" DROP COLUMN "email",
DROP COLUMN "phone",
ADD COLUMN     "enrollment" TEXT NOT NULL,
ADD COLUMN     "status" "Status" NOT NULL;
