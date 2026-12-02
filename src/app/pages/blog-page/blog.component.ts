import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UiPageLayoutComponent } from '../../shared/design/ui-page-layout/ui-page-layout.component';
import { UiButtonDirective } from '../../shared/directives/ui-button.directive';
import { SeoService } from '../../services/seo.service';
import { UiFaq } from '../../shared/design/ui-faq/ui-faq';

@Component({
  selector: 'app-blog',
  imports: [UiPageLayoutComponent, UiButtonDirective, UiFaq, RouterLink],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css'
})
export class BlogComponent implements OnInit {
  private seo = inject(SeoService);

  readonly categories = ['Tous les articles', 'Événementiel', 'Communication', 'Site web', 'Graphisme'];

  ngOnInit() {
    this.seo.updateMetaTags({
      title: 'Blog - Conseils communication & événementiel | Clémence, Freelance à Lyon',
      description: 'Événement d’entreprise, réseaux sociaux, site web, graphisme : des réponses concrètes aux questions que se posent les entreprises.',
      keywords: 'blog communication lyon, conseils événementiel entreprise, conseils réseaux sociaux, site vitrine petite entreprise',
      url: 'https://clemence-jomain.com/blog',
      image: 'https://www.clemence-jomain.com/images/og-image.jpg',
      page: 'blog'
    });
  }
}
