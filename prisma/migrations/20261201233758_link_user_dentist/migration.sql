/*
  Warnings:

  - A unique constraint covering the columns `[dentistId]` on the table `users` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "users" ADD COLUMN     "dentistId" INTEGER;

-- CreateIndex
CREATE UNIQUE INDEX "users_dentistId_key" ON "users"("dentistId");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_dentistId_fkey" FOREIGN KEY ("dentistId") REFERENCES "dentists"("id") ON DELETE SET NULL ON UPDATE CASCADE;
