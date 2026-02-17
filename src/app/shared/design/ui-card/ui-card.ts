import { Component, input } from '@angular/core';
import { UiImage } from "../ui-image/ui-image";
import { UiTitleDirective } from "../../directives/ui-title.directive";

@Component({
  selector: 'ui-card',
  imports: [UiImage, UiTitleDirective],
  templateUrl: './ui-card.html',
  styleUrl: './ui-card.css',
})
export class UiCard {
  readonly type = input<CardType | string>('big');
  readonly image = input<string>();
  readonly imageAlt = input<string>('Image');
}

export enum CardType {
  Big = 'big',
  Small = 'small',
}
