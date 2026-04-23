-- AlterTable
ALTER TABLE "Category" ADD COLUMN     "imageKey" TEXT,
ADD COLUMN     "sortOrder" INTEGER NOT NULL DEFAULT 0;
