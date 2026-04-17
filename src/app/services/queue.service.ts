import { Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import {
  QueueCounter,
  QueueItem,
  ResetQueuesResponse,
  UpdateQueueStatusRequest
} from '../models/queue.model';
import { HttpService } from './http.service';

@Injectable({
  providedIn: 'root'
})
export class QueueService {
  private readonly baseUrl = 'api/queue';
  private readonly latestCreatedQueueSignal = signal<QueueItem | null>(null);

  constructor(private readonly httpService: HttpService) {}

  readonly latestCreatedQueue = this.latestCreatedQueueSignal.asReadonly();

  getAllQueues(): Observable<QueueItem[]> {
    return this.httpService.get<QueueItem[]>(this.baseUrl);
  }

  getAllCounters(): Observable<QueueCounter[]> {
    return this.httpService.get<QueueCounter[]>(`${this.baseUrl}/counter`);
  }

  getQueuesByStatus(status: string): Observable<QueueItem[]> {
    return this.httpService.get<QueueItem[]>(`${this.baseUrl}/status/${status}`);
  }

  createQueue(): Observable<QueueItem> {
    return new Observable<QueueItem>((subscriber) => {
      const subscription = this.httpService
        .post<QueueItem, null>(`${this.baseUrl}/create`, null)
        .subscribe({
          next: (queue) => {
            this.latestCreatedQueueSignal.set(queue);
            subscriber.next(queue);
          },
          error: (error) => subscriber.error(error),
          complete: () => subscriber.complete()
        });

      return () => subscription.unsubscribe();
    });
  }

  resetQueues(): Observable<ResetQueuesResponse> {
    return new Observable<ResetQueuesResponse>((subscriber) => {
      const subscription = this.httpService
        .post<ResetQueuesResponse, null>(`${this.baseUrl}/reset`, null)
        .subscribe({
          next: (response) => {
            this.latestCreatedQueueSignal.set(null);
            subscriber.next(response);
          },
          error: (error) => subscriber.error(error),
          complete: () => subscriber.complete()
        });

      return () => subscription.unsubscribe();
    });
  }

  updateQueueStatus(id: number, status: string): Observable<QueueItem> {
    const payload: UpdateQueueStatusRequest = { status };
    return this.httpService.patch<QueueItem, UpdateQueueStatusRequest>(
      `${this.baseUrl}/${id}/status`,
      payload
    );
  }

  callQueue(id: number): Observable<QueueItem> {
    return this.httpService.patch<QueueItem, null>(`${this.baseUrl}/${id}/call`, null);
  }

  completeQueue(id: number): Observable<QueueItem> {
    return this.httpService.patch<QueueItem, null>(`${this.baseUrl}/${id}/done`, null);
  }

  cancelQueue(id: number): Observable<QueueItem> {
    return this.httpService.patch<QueueItem, null>(`${this.baseUrl}/${id}/cancel`, null);
  }

  setLatestCreatedQueue(queue: QueueItem | null): void {
    this.latestCreatedQueueSignal.set(queue);
  }
}
