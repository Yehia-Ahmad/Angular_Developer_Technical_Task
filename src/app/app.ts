import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ConfirmationContainer } from './shared/components/confirmation-container/confirmation-container';
import { ToastContainer } from './shared/components/toast-container/toast-container';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToastContainer, ConfirmationContainer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
