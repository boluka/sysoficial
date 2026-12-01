/*
  Warnings:

  - You are about to drop the column `inicio_he` on the `FormTrocaHe` table. All the data in the column will be lost.
  - You are about to drop the column `servidor_he` on the `FormTrocaHe` table. All the data in the column will be lost.
  - You are about to drop the column `termino_he` on the `FormTrocaHe` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "FormTrocaHe" DROP COLUMN "inicio_he",
DROP COLUMN "servidor_he",
DROP COLUMN "termino_he",
ADD COLUMN     "servidores_he" JSONB;
