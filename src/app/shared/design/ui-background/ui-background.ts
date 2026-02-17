import {
  Component,
  HostBinding,
  input,
} from '@angular/core';

@Component({
  selector: 'ui-background',
  standalone: true,
  templateUrl: './ui-background.html',
  styleUrl: './ui-background.css',
})
export class UiBackground {

  readonly color = input<BackgroundColor | string>('yellow');

  @HostBinding('class.background-yellow')
  get isYellow() {
    return this.color() === BackgroundColor.Yellow;
  }

  @HostBinding('class.background-brown')
  get isBrown() {
    return this.color() === BackgroundColor.Brown;
  }
}

export enum BackgroundColor {
  Yellow = 'yellow',
  Brown = 'brown',
}
