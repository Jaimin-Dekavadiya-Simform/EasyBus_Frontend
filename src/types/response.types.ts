export enum StatusMessage {
  SUCCESS = 'SUCCESS',
  PENDING_VERIFICATION = 'PENDING_VERIFICATION',
}
export interface ApiResponse<T> {
  data: T;
  message: string;
  statusCode: number;
  status: StatusMessage;
}
