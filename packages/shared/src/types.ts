// Design Status Types
export type DesignStatus = 'pending' | 'processing' | 'completed' | 'failed';

// Issue Types
export type IssueType = 'EMPTY' | 'OUT_OF_BOUNDS';

// Rectangle Item
export interface RectangleItem {
  x: number;
  y: number;
  width: number;
  height: number;
  fill: string;
  isOutOfBounds?: boolean;
}

// Design Document
export interface Design {
  _id: string;
  filename: string;
  status: DesignStatus;
  svgWidth?: number;
  svgHeight?: number;
  items: RectangleItem[];
  itemsCount: number;
  coverageRatio?: number;
  issues: IssueType[];
  rawSvgPath?: string;
  createdAt: Date;
  updatedAt: Date;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface DesignListResponse {
  designs: Design[];
  total: number;
}

// Upload Response
export interface UploadResponse {
  design: Design;
  message: string;
}
