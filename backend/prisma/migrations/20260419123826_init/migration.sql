/*
  Warnings:

  - You are about to drop the column `voiceUrl` on the `Message` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Message" DROP COLUMN "voiceUrl",
ADD COLUMN     "audioUrl" TEXT;
