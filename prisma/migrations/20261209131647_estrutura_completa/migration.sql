/*
  Warnings:

  - Added the required column `senha` to the `Cliente` table without a default value. This is not possible if the table is not empty.

*/
-- CreateTable
CREATE TABLE "Farmaceutico" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "crf" TEXT NOT NULL,
    "senha" TEXT NOT NULL,
    "cargo" TEXT NOT NULL DEFAULT 'Farmacêutico',
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "criadoEm" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Manipulacao" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "protocolo" TEXT NOT NULL,
    "nomeCliente" TEXT NOT NULL,
    "whatsapp" TEXT NOT NULL,
    "email" TEXT,
    "tipoFormula" TEXT NOT NULL,
    "observacoes" TEXT,
    "arquivoNome" TEXT,
    "status" TEXT NOT NULL DEFAULT 'AGUARDANDO_ORCAMENTO',
    "valorEstimado" REAL,
    "clienteId" INTEGER,
    "farmaceuticoId" INTEGER,
    "criadoEm" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Manipulacao_clienteId_fkey" FOREIGN KEY ("clienteId") REFERENCES "Cliente" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Manipulacao_farmaceuticoId_fkey" FOREIGN KEY ("farmaceuticoId") REFERENCES "Farmaceutico" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Cliente" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senha" TEXT NOT NULL,
    "cpf" TEXT NOT NULL,
    "telefone" TEXT,
    "endereco" TEXT,
    "criadoEm" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Cliente" ("cpf", "criadoEm", "email", "endereco", "id", "nome", "telefone") SELECT "cpf", "criadoEm", "email", "endereco", "id", "nome", "telefone" FROM "Cliente";
DROP TABLE "Cliente";
ALTER TABLE "new_Cliente" RENAME TO "Cliente";
CREATE UNIQUE INDEX "Cliente_email_key" ON "Cliente"("email");
CREATE UNIQUE INDEX "Cliente_cpf_key" ON "Cliente"("cpf");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "Farmaceutico_email_key" ON "Farmaceutico"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Farmaceutico_crf_key" ON "Farmaceutico"("crf");

-- CreateIndex
CREATE UNIQUE INDEX "Manipulacao_protocolo_key" ON "Manipulacao"("protocolo");
