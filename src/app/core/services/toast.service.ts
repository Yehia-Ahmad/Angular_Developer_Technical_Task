import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ToastType = 'success' | 'error';

export interface ToastMessage {
  id: number;
  message: string;
  type: ToastType;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private nextId = 1;
  private readonly messagesSubject = new BehaviorSubject<ToastMessage[]>([]);

  readonly messages$ = this.messagesSubject.asObservable();

  success(message: string): void {
    this.show(message, 'success');
  }

  error(message = 'Something went wrong. Please try again.'): void {
    this.show(message, 'error');
  }

  dismiss(id: number): void {
    this.messagesSubject.next(this.messagesSubject.value.filter((message) => message.id !== id));
  }

  private show(message: string, type: ToastType): void {
    const toast: ToastMessage = {
      id: this.nextId++,
      message,
      type
    };

    this.messagesSubject.next([...this.messagesSubject.value, toast]);
    setTimeout(() => this.dismiss(toast.id), 3200);
  }
}
