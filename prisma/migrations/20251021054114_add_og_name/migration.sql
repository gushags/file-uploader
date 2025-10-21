/*
  Warnings:

  - Added the required column `ogName` to the `File` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "File" ADD COLUMN     "ogName" VARCHAR(255) NOT NULL;
