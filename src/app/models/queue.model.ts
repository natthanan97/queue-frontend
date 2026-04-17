export interface QueueItem {
  id: number;
  queueNumber: string;
  prefix: string;
  runningNumber: number;
  status: string;
  createdAt: string;
  updatedAt?: string | null;
  valid: boolean;
}

export interface QueueCounter {
  id: number;
  currentPrefix: string;
  currentNumber: number;
  valid?: boolean;
}

export interface UpdateQueueStatusRequest {
  status: string;
}

export interface ResetQueuesResponse {
  message: string;
  counter: {
    prefix: string;
    number: number;
  };
  archivedQueues: number;
}
