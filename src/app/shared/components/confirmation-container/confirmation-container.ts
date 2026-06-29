import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ConfirmationService } from '../../../core/services/confirmation.service';
import { ConfirmationModal } from '../confirmation-modal/confirmation-modal';

@Component({
  selector: 'app-confirmation-container',
  imports: [AsyncPipe, ConfirmationModal],
  templateUrl: './confirmation-container.html'
})
export class ConfirmationContainer {
  protected readonly confirmationService = inject(ConfirmationService);
  readonly request$ = this.confirmationService.request$;
}
