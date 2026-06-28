import { EarthquakeRecord } from "./types";
import { UsgsEarthquakeFeature } from "./usgsTypes";

export function UsgsToInternal(input: UsgsEarthquakeFeature): EarthquakeRecord {
    let result: EarthquakeRecord = {
        id: input.id,
        title: input.properties.title,
        type: input.properties.type,
        latitude: input.geometry.coordinates[1],
        longitude: input.geometry.coordinates[0],
        depth: input.geometry.coordinates[2],
        magnitude: input.properties.mag,
        magType: input.properties.magType, 
        startTime: new Date(input.properties.time),
        tsunami: Boolean(input.properties.tsunami),
        significance: input.properties.sig,
        reportingNetwork: input.properties.net,
        numSeismicStations: input.properties.nst,
        minDistFromStation: input.properties.dmin,
        largestStationGap: input.properties.gap,
        travelTimeResidual: input.properties.rms,
    }

    return result;
}