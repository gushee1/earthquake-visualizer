-- CreateTable
CREATE TABLE "Earthquake" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "depth" DOUBLE PRECISION NOT NULL,
    "magnitude" DOUBLE PRECISION NOT NULL,
    "magType" TEXT NOT NULL,
    "startTime" TIMESTAMP(3) NOT NULL,
    "tsunami" INTEGER NOT NULL,
    "significance" INTEGER NOT NULL,
    "reportingNetwork" TEXT NOT NULL,
    "numSeismicStations" INTEGER NOT NULL,
    "minDistFromStation" DOUBLE PRECISION NOT NULL,
    "largestStationGap" DOUBLE PRECISION NOT NULL,
    "travelTimeResidual" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "Earthquake_pkey" PRIMARY KEY ("id")
);
