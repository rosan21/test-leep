/**
 * Interface for Chart.js dataset structure
 */
export interface IChartDataset {
  label: string;
  data: number[];
}

/**
 * Interface for the Chart.js formatted response
 */
export interface IChartJsFormat {
  school_id: number;
  school_name: string;
  chart: string;
  labels: string[];
  data: IChartDataset[];
}

/**
 * Interface for month mapping
 */
export interface IMonthMap {
  [key: string]: string;
}
