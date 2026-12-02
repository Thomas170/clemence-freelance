import { Component, afterNextRender, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./shared/core/header/header.component";
import { FooterComponent } from "./shared/core/footer/footer.component";
import { UiToasterComponent } from "./shared/design/ui-toaster/ui-toaster.component";
import { CookieBannerComponent } from "./shared/core/cookie-banner/cookie-banner.component";
import { ConsentService } from "./services/consent.service";

@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent,
    FooterComponent,
    RouterOutlet,
    UiToasterComponent,
    CookieBannerComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  private consent = inject(ConsentService);

  constructor() {
    // Uniquement dans le navigateur, une fois la page affichée
    afterNextRender(() => this.consent.init());
  }
}
