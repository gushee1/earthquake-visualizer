/*
  Warnings:

  - Changed the type of `tsunami` on the `Earthquake` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Earthquake" ALTER COLUMN "magnitude" DROP NOT NULL,
ALTER COLUMN "magType" DROP NOT NULL,
DROP COLUMN "tsunami",
ADD COLUMN     "tsunami" BOOLEAN NOT NULL,
ALTER COLUMN "numSeismicStations" DROP NOT NULL,
ALTER COLUMN "minDistFromStation" DROP NOT NULL,
ALTER COLUMN "largestStationGap" DROP NOT NULL,
ALTER COLUMN "travelTimeResidual" DROP NOT NULL;
