export interface Plant {
  name: string;
  water_min: number;
  water_max: number;
  light_min: number;
  light_max: number;
}

export interface PlantSensorData {
  plantName: string;
  soilMoisture: number;
  lightLevel: number;
  ledStatus: string;
}

export interface WeatherStationData {
  temperature: number;
  humidity: number;
  timestamp: number;
} 