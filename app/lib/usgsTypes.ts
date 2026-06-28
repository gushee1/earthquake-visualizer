export type UsgsEarthquakeMetadata = {
  generated: number;
  url: string;
  title: string;
  status: number;
  api: string;
  count: number;
};

export type UsgsEarthquakeProperties = {
  mag: number | null;
  place: string | null;
  time: number;
  updated: number;
  tz: number | null;
  url: string;
  detail: string;
  felt: number | null;
  cdi: number | null;
  mmi: number | null;
  alert: string | null;
  status: string;
  tsunami: number;
  sig: number;
  net: string;
  code: string;
  ids: string;
  sources: string;
  types: string;
  nst: number | null;
  dmin: number | null;
  rms: number | null;
  gap: number | null;
  magType: string | null;
  type: string;
  title: string;
};

export type UsgsEarthquakeGeometry = {
  type: "Point";
  coordinates: [
    longitude: number,
    latitude: number,
    depthKm: number,
  ];
};

export type UsgsEarthquakeFeature = {
  type: "Feature";
  properties: UsgsEarthquakeProperties;
  geometry: UsgsEarthquakeGeometry;
  id: string;
};

export type UsgsEarthquakeFeed = {
  type: "FeatureCollection";
  metadata: UsgsEarthquakeMetadata;
  features: UsgsEarthquakeFeature[];
};