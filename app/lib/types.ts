export type EarthquakeRecord = {
    id: string,
    title: string;
    type: string;
    latitude: number;
    longitude: number;
    depth: number;
    magnitude: number | null;
    magType: string | null;
    startTime: Date;
    tsunami: boolean;
    significance: number;
    reportingNetwork: string;
    numSeismicStations: number | null;
    minDistFromStation: number | null;
    largestStationGap: number | null;
    travelTimeResidual: number | null;
};
