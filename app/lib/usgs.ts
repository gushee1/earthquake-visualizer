import type {
  UsgsEarthquakeFeature,
  UsgsEarthquakeFeed,
} from "./usgsTypes";

export async function fetchEarthquakes(endpoint: string): Promise<UsgsEarthquakeFeature[]> {
  const response = await fetch(endpoint);

  if (!response.ok) {
    throw new Error(
      `USGS request failed: ${response.status} ${response.statusText}`,
    );
  }

  const body = (await response.json()) as UsgsEarthquakeFeed;

  if (body.type !== "FeatureCollection" || !Array.isArray(body.features)) {
    throw new Error("USGS response was not a valid earthquake FeatureCollection");
  }

  return body.features;
}