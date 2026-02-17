import { Component, inject } from '@angular/core';
import { UiPageLayoutComponent } from "../../shared/design/ui-page-layout/ui-page-layout.component";
import { SeoService } from '../../services/seo.service';
import { UiTitleDirective } from "../../shared/directives/ui-title.directive";
import { UiButtonDirective } from "../../shared/directives/ui-button.directive";
import { UiDecor } from "../../shared/design/ui-decor/ui-decor";
import { UiInfo } from "../../shared/design/ui-highlight/ui-info";
import { UiBackground } from "../../shared/design/ui-background/ui-background";
import { UiCard } from "../../shared/design/ui-card/ui-card";
import { PropertiesService } from '../../services/properties.service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-services',
  imports: [UiPageLayoutComponent, UiTitleDirective, UiButtonDirective, UiDecor, UiInfo, UiBackground, UiCard, RouterLink],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent {
  private seo = inject(SeoService);
  readonly properties = inject(PropertiesService);

  ngOnInit() {
    this.seo.updateMetaTags({
      title: 'Clémence - Freelance Communication à Lyon | Stratégie Digitale',
      description: 'Découvrez mes services en communication et mes réalisations à Lyon.',
      keywords: 'freelance communication lyon, community manager lyon, stratégie digitale lyon, communication digitale rhône-alpes',
      url: 'https://clemence-jomain.com',
      image: 'https://clemence-jomain.com/me.png',
      page: 'services'
    });
  }
}
