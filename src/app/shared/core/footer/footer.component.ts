import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UiToasterService } from '../../design/ui-toaster/ui-toaster.service';
import { PropertiesService } from '../../../services/properties.service';
import { ConsentService } from '../../../services/consent.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  readonly uiToasterService = inject(UiToasterService);
  readonly properties = inject(PropertiesService);
  readonly consent = inject(ConsentService);

  readonly instagram = this.properties.instagramLink;
  readonly linkedin = this.properties.linkedinLink;
  readonly year = new Date().getFullYear();

  copy(value: string, name: string) {
    navigator.clipboard.writeText(value);
    this.uiToasterService.show(name + ' copié !');
  }
}
