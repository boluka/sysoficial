/*
  Warnings:

  - You are about to drop the `FormTrocaHe` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "FormTrocaHe" DROP CONSTRAINT "FormTrocaHe_relatorioId_fkey";

-- DropTable
DROP TABLE "FormTrocaHe";

-- CreateTable
CREATE TABLE "FormHe" (
    "id" SERIAL NOT NULL,
    "servidores" JSONB,
    "relatorioId" TEXT NOT NULL,

    CONSTRAINT "FormHe_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FormTrocas" (
    "id" SERIAL NOT NULL,
    "servidores" JSONB,
    "relatorioId" TEXT NOT NULL,

    CONSTRAINT "FormTrocas_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "FormHe_relatorioId_key" ON "FormHe"("relatorioId");

-- CreateIndex
CREATE UNIQUE INDEX "FormTrocas_relatorioId_key" ON "FormTrocas"("relatorioId");

-- AddForeignKey
ALTER TABLE "FormHe" ADD CONSTRAINT "FormHe_relatorioId_fkey" FOREIGN KEY ("relatorioId") REFERENCES "RelatorioDoDia"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FormTrocas" ADD CONSTRAINT "FormTrocas_relatorioId_fkey" FOREIGN KEY ("relatorioId") REFERENCES "RelatorioDoDia"("id") ON DELETE CASCADE ON UPDATE CASCADE;
