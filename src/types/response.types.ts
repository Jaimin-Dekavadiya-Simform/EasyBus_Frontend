export enum StatusMessage {
  SUCCESS = 'SUCCESS',
  PENDING_VERIFICATION = 'PENDING_VERIFICATION',
}
export interface ApiResponse {
  message: string;
  statusCode: number;
  status: StatusMessage;
}
