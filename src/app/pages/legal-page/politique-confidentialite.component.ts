import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../services/seo.service';
import { PropertiesService } from '../../services/properties.service';
import { UiPageLayoutComponent } from '../../shared/design/ui-page-layout/ui-page-layout.component';
import { LEGAL_INFO } from './legal-info';

@Component({
  selector: 'app-politique-confidentialite',
  imports: [UiPageLayoutComponent, RouterLink],
  templateUrl: './politique-confidentialite.component.html',
  styleUrl: './legal.css'
})
export class PolitiqueConfidentialiteComponent implements OnInit {
  private seo = inject(SeoService);
  readonly properties = inject(PropertiesService);
  readonly info = LEGAL_INFO;

  ngOnInit() {
    this.seo.updateMetaTags({
      title: 'Politique de confidentialité - Clémence Jomain, Freelance Communication & Événementiel à Lyon',
      description: 'Comment sont collectées et utilisées les données personnelles transmises via le site clemence-jomain.com.',
      keywords: 'politique de confidentialité, RGPD',
      url: 'https://clemence-jomain.com/politique-de-confidentialite',
      image: 'https://www.clemence-jomain.com/images/og-image.jpg',
      page: 'politique-de-confidentialite'
    });
  }
}
