import { UsgsToInternal } from "./earthquakeMapper";
import { EarthquakeRecord } from "./types";
import { fetchEarthquakes } from "./usgs";
import prisma from "./prisma";

//TODO: probably also want an endpoint that will pull quakes that have been modified in the last day, in addition to the ones that occur every day

export async function getNewQuakes() {
    let quakes = await fetchEarthquakes("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson");
    let input = quakes.map(UsgsToInternal);
    await upsertQuakes(input);
}

export async function getQuakesWithQuery(startTime: Date, endTime: Date){
    let quakes = await fetchEarthquakes(`https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=${startTime.toISOString()}&endtime=${endTime.toISOString()}`);
    let input = quakes.map(UsgsToInternal);
    await upsertQuakes(input);
}

export async function upsertQuakes(quakes: EarthquakeRecord[]): Promise<void> {
    for (const {id, ...data} of quakes) {
        prisma.earthquake.upsert({
            where: { id },
            create: {
                id, ...data,
            },
            update: data,
        });
    }
}