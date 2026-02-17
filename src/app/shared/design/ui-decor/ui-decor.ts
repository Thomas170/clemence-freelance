import { Component, input } from '@angular/core';
import { UiImage } from "../ui-image/ui-image";
import { UiButtonDirective } from "../../directives/ui-button.directive";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'ui-decor',
  imports: [UiImage, UiButtonDirective, RouterLink],
  templateUrl: './ui-decor.html',
  styleUrl: './ui-decor.css',
})
export class UiDecor {
  readonly backgroundImage = input<string>();
  readonly buttonValue = input<string>();
  readonly link = input<string>();
  readonly imageAlt = input<string>('Image');
}
