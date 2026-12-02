import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../services/seo.service';
import { UiPageLayoutComponent } from '../../shared/design/ui-page-layout/ui-page-layout.component';
import { UiButtonDirective } from '../../shared/directives/ui-button.directive';
import { UiFaq } from '../../shared/design/ui-faq/ui-faq';
import { UiSlider } from '../../shared/design/ui-slider/ui-slider';

@Component({
  selector: 'app-services',
  imports: [UiPageLayoutComponent, UiButtonDirective, UiFaq, UiSlider, RouterLink],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent implements OnInit {
  private seo = inject(SeoService);

  ngOnInit() {
    this.seo.updateMetaTags({
      title: 'Services communication & événementiel à Lyon | Clémence Jomain',
      description: 'Gestion de projets événementiels et communication à Lyon : séminaires, conventions, réseaux sociaux, contenus, site web et graphisme, du brief au jour J.',
      keywords: 'chef de projet événementiel lyon, freelance communication lyon, organisation séminaire lyon, création de contenus lyon, graphisme lyon',
      url: 'https://www.clemence-jomain.com/services',
      image: 'https://www.clemence-jomain.com/images/og-image.jpg',
      page: 'services'
    });
  }
}
