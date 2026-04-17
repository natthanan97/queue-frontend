import { NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { QueueService } from '../../services/queue.service';

@Component({
  selector: 'app-queue-current',
  imports: [RouterLink, NgIf],
  templateUrl: './queue-current.component.html',
  styleUrl: './queue-current.component.scss'
})
export class QueueCurrentComponent {
  private readonly queueService = inject(QueueService);

  currentQueueNumber = '-';
  isLoading = true;
  errorMessage = '';

  constructor() {
    this.loadCurrentQueue();
  }

  resetQueues(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.queueService.resetQueues()
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: () => {
          this.currentQueueNumber = 'A0';
        },
        error: () => {
          this.errorMessage = 'ไม่สามารถล้างคิวได้';
        }
      });
  }

  private loadCurrentQueue(): void {
    this.queueService.getAllCounters()
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (counters) => {
          const counter = counters.find((item) => item.id === 1) ?? counters[0];
          this.currentQueueNumber = counter
            ? `${counter.currentPrefix}${counter.currentNumber}`
            : '-';
        },
        error: () => {
          this.errorMessage = 'ไม่สามารถโหลดข้อมูลคิวปัจจุบันได้';
        }
      });
  }
}
