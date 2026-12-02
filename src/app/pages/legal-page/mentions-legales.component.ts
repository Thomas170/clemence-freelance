import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../services/seo.service';
import { PropertiesService } from '../../services/properties.service';
import { UiPageLayoutComponent } from '../../shared/design/ui-page-layout/ui-page-layout.component';
import { LEGAL_INFO } from './legal-info';

@Component({
  selector: 'app-mentions-legales',
  imports: [UiPageLayoutComponent, RouterLink],
  templateUrl: './mentions-legales.component.html',
  styleUrl: './legal.css'
})
export class MentionsLegalesComponent implements OnInit {
  private seo = inject(SeoService);
  readonly properties = inject(PropertiesService);
  readonly info = LEGAL_INFO;

  ngOnInit() {
    this.seo.updateMetaTags({
      title: 'Mentions légales - Clémence Jomain, Freelance Communication & Événementiel à Lyon',
      description: 'Mentions légales du site clemence-jomain.com : éditeur, hébergeur, propriété intellectuelle.',
      keywords: 'mentions légales',
      url: 'https://clemence-jomain.com/mentions-legales',
      image: 'https://www.clemence-jomain.com/images/og-image.jpg',
      page: 'mentions-legales'
    });
  }
}
