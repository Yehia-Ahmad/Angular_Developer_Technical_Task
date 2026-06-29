import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-state-message',
  templateUrl: './state-message.html',
  styleUrl: './state-message.scss'
})
export class StateMessage {
  @Input({ required: true }) title = '';
  @Input() message = '';
}
