import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../services/seo.service';
import { UiPageLayoutComponent } from '../../shared/design/ui-page-layout/ui-page-layout.component';
import { UiButtonDirective } from '../../shared/directives/ui-button.directive';
import { UiImage } from '../../shared/design/ui-image/ui-image';
import { UiFaq } from '../../shared/design/ui-faq/ui-faq';
import { UiSlider } from '../../shared/design/ui-slider/ui-slider';

type Testimonial = { text: string; name: string; role: string };

@Component({
  selector: 'app-home',
  imports: [UiPageLayoutComponent, UiButtonDirective, UiImage, UiFaq, UiSlider, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  private seo = inject(SeoService);

  /**
   * Témoignages clients (section « Ils en parlent mieux que moi »).
   * La section reste masquée tant que cette liste est vide. Exemple :
   * { text: 'Deux ou trois phrases sur la collaboration.', name: 'Prénom Nom', role: 'Fonction, Entreprise' },
   */
  readonly testimonials: Testimonial[] = [];

  ngOnInit() {
    this.seo.updateMetaTags({
      title: 'Freelance communication & événementiel à Lyon | Clémence Jomain',
      description: 'Cheffe de projet freelance à Lyon : organisation d’événements professionnels (séminaires, salons, conventions) et communication opérationnelle (contenus, réseaux sociaux, print).',
      keywords: 'freelance communication lyon, chef de projet événementiel lyon, organisation séminaire lyon, communication opérationnelle',
      url: 'https://www.clemence-jomain.com',
      image: 'https://www.clemence-jomain.com/images/og-image.jpg',
      page: ''
    });
  }
}
