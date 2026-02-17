import { Component, input } from '@angular/core';
import { UiImage } from "../ui-image/ui-image";

@Component({
  selector: 'ui-info',
  imports: [UiImage],
  templateUrl: './ui-info.html',
  styleUrl: './ui-info.css',
  host: {
    '[class.info]': `type() === 'info'`,
  }
})
export class UiInfo {
  readonly type = input<'info' | 'warning' | 'error' | 'success'>('info');
}
