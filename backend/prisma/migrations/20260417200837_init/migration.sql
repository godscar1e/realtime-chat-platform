/*
  Warnings:

  - You are about to drop the `MessageSeen` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "MessageType" AS ENUM ('TEXT', 'IMAGE');

-- DropForeignKey
ALTER TABLE "MessageSeen" DROP CONSTRAINT "MessageSeen_messageId_fkey";

-- AlterTable
ALTER TABLE "Message" ADD COLUMN     "imageUrl" TEXT,
ADD COLUMN     "type" "MessageType" NOT NULL DEFAULT 'TEXT';

-- DropTable
DROP TABLE "MessageSeen";
