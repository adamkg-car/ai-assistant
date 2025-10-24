export type ResponseType = 'text' | 'table' | 'chart';
export type ChartType = 'bar' | 'line';

export interface ApiResponse {
  type: ResponseType;
  data: TextResponse | TableResponse | ChartResponse;
}

export interface TextResponse {
  content: string;
}

export interface TableResponse {
  headers: string[];
  rows: any[][];
}

export interface ChartResponse {
  chartType: ChartType;
  labels: string[];
  datasets: ChartDataset[];
  title?: string;
}

export interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor?: string | string[];
  borderColor?: string | string[];
  borderWidth?: number;
}

export interface QueryRequest {
  query: string;
}

export interface ConversationItem {
  query: string;
  response: ApiResponse;
  timestamp: Date;
}
