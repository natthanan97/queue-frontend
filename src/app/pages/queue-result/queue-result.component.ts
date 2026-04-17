import { DatePipe, NgIf } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { QueueItem } from '../../models/queue.model';
import { QueueService } from '../../services/queue.service';

@Component({
  selector: 'app-queue-result',
  imports: [RouterLink, DatePipe, NgIf],
  templateUrl: './queue-result.component.html',
  styleUrl: './queue-result.component.scss'
})
export class QueueResultComponent {
  private readonly router = inject(Router);
  private readonly queueService = inject(QueueService);
  private readonly navigationState = this.router.getCurrentNavigation()?.extras.state as
    | { queue?: QueueItem }
    | undefined;

  readonly queue = computed(() => {
    return this.navigationState?.queue ?? this.queueService.latestCreatedQueue();
  });
}
