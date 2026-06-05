export interface Stop {
  id: string;
  name: string;
}

export interface StopState {
  stops: Stop[];
  isInitialized: boolean;
  isLoading: boolean;
  isError: boolean;
  message: string;
}
