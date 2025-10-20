// Device data from Open Data API

export interface ApiResponse<T> {
  data: T;
  status: "success" | "error";
  message?: string;
}

export const DEVICE_NAMES = {
  TV: 1,
  "Mobilni telefon": 2,
  "Personalni računar (PC)": 3,
  "Kablovska TV": 4,
  Laptop: 5,
} as const;

export type DeviceName = keyof typeof DEVICE_NAMES;
export type DeviceId = (typeof DEVICE_NAMES)[keyof typeof DEVICE_NAMES];

export const DATA_STATUS = {
  A: "Konačan podatak",
  O: "Ne raspolaže se podatkom",
} as const;

export type DataStatusId = keyof typeof DATA_STATUS;
export type DataStatusName = (typeof DATA_STATUS)[keyof typeof DATA_STATUS];

export const YEARS = {
  "2006": 2006,
  "2007": 2007,
  "2008": 2008,
  "2009": 2009,
  "2010": 2010,
  "2011": 2011,
  "2012": 2012,
  "2013": 2013,
  "2014": 2014,
  "2015": 2015,
  "2016": 2016,
  "2017": 2017,
  "2018": 2018,
  "2019": 2019,
  "2020": 2020,
  "2021": 2021,
  "2022": 2022,
  "2023": 2023,
  "2024": 2024,
} as const;

export type YearString = keyof typeof YEARS;
export type YearNumber = (typeof YEARS)[keyof typeof YEARS];

export interface StatisticsData {
  idindikator: string;
  IDTer: string;
  nTer: string;
  mes: string;
  god: YearString;
  IDVrUredjaja: DeviceId;
  nVrUredjaja: DeviceName;
  vrednost: number | null;
  idJedinicaMere: string;
  nJedinicaMere: string;
  nIzvorI: string;
  Indikator: string;
  IDStatusPodatka: DataStatusId;
  nStatusPodatka: DataStatusName;
  // Computed unique ID for lists
  id: string; // `${idindikator}-${god}-${IDVrUredjaja}`
}

// Chart data format for device statistics by year
export interface DeviceChartData {
  year: string;
  [deviceName: string]: string | number | null;
}
