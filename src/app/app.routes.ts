import { Routes } from '@angular/router';
import { QueueCurrentComponent } from './pages/queue-current/queue-current.component';
import { QueueResultComponent } from './pages/queue-result/queue-result.component';
import { QueueTicketComponent } from './pages/queue-ticket/queue-ticket.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'queue-ticket' },
  { path: 'queue-ticket', component: QueueTicketComponent },
  { path: 'queue-result', component: QueueResultComponent },
  { path: 'queue-current', component: QueueCurrentComponent },
];
