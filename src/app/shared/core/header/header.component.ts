import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { UiLinkDirective } from "../../directives/ui-link.directive";
import { UiButtonDirective } from "../../directives/ui-button.directive";
import { PropertiesService } from '../../../services/properties.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, UiLinkDirective, UiButtonDirective],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  readonly properties = inject(PropertiesService);
}
