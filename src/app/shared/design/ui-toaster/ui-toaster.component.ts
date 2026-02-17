import { Component } from '@angular/core';
import { UiToasterService } from './ui-toaster.service';

@Component({
  selector: 'ui-toaster',
  standalone: true,
  imports: [],
  templateUrl: './ui-toaster.component.html',
  styleUrl: './ui-toaster.component.css',
})
export class UiToasterComponent {
  message: string | null = null;
  type: 'success' | 'error' | 'info' = 'info';

  constructor(private toaster: UiToasterService) {
    this.toaster.message$.subscribe((msg: string | null) => {
      this.message = msg;
    });
  }
}
