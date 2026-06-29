import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';

export interface ConfirmationRequest {
  title: string;
  message: string;
  confirmLabel: string;
  result: Subject<boolean>;
}

export interface ConfirmationOptions {
  title: string;
  message: string;
  confirmLabel?: string;
}

@Injectable({ providedIn: 'root' })
export class ConfirmationService {
  private readonly requestSubject = new BehaviorSubject<ConfirmationRequest | null>(null);

  readonly request$ = this.requestSubject.asObservable();

  confirm(options: ConfirmationOptions): Observable<boolean> {
    const result = new Subject<boolean>();

    this.requestSubject.next({
      title: options.title,
      message: options.message,
      confirmLabel: options.confirmLabel ?? 'Confirm',
      result
    });

    return result.asObservable();
  }

  resolve(value: boolean): void {
    const request = this.requestSubject.value;

    if (!request) {
      return;
    }

    request.result.next(value);
    request.result.complete();
    this.requestSubject.next(null);
  }
}
