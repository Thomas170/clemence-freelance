import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UiToasterService {
  private messageSubject = new BehaviorSubject<string | null>(null);
  message$ = this.messageSubject.asObservable();

  show(message: string, type = 'info', duration = 3000) {
    this.messageSubject.next(message);

    setTimeout(() => {
      this.messageSubject.next(null);
    }, duration);
  }
}
