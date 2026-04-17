import { NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { QueueService } from '../../services/queue.service';

@Component({
  selector: 'app-queue-ticket',
  imports: [NgIf],
  templateUrl: './queue-ticket.component.html',
  styleUrl: './queue-ticket.component.scss'
})
export class QueueTicketComponent {
  private readonly queueService = inject(QueueService);
  private readonly router = inject(Router);

  isCreating = false;
  isResetting = false;
  errorMessage = '';
  resetMessage = '';

  createQueue(): void {
    if (this.isCreating) {
      return;
    }

    this.errorMessage = '';
    this.resetMessage = '';
    this.isCreating = true;

    this.queueService.createQueue()
      .pipe(finalize(() => (this.isCreating = false)))
      .subscribe({
        next: (queue) => {
          void this.router.navigate(['/queue-result'], {
            state: { queue }
          });
        },
        error: () => {
          this.errorMessage = 'ไม่สามารถสร้างบัตรคิวได้';
        }
      });
  }

  resetQueues(): void {
    if (this.isResetting) {
      return;
    }

    this.errorMessage = '';
    this.resetMessage = '';
    this.isResetting = true;

    this.queueService.resetQueues()
      .pipe(finalize(() => (this.isResetting = false)))
      .subscribe({
        next: (response) => {
          this.resetMessage = response.message;
        },
        error: () => {
          this.errorMessage = 'ไม่สามารถล้างคิวได้';
        }
      });
  }
}
