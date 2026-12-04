import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UiPageLayoutComponent } from '../../shared/design/ui-page-layout/ui-page-layout.component';
import { UiButtonDirective } from '../../shared/directives/ui-button.directive';
import { SeoService } from '../../services/seo.service';
import { UiFaq } from '../../shared/design/ui-faq/ui-faq';
import { ARTICLES, ArticleCategory } from './blog.data';

@Component({
  selector: 'app-blog',
  imports: [UiPageLayoutComponent, UiButtonDirective, UiFaq, RouterLink],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css'
})
export class BlogComponent implements OnInit {
  private seo = inject(SeoService);

  readonly categories: { value: ArticleCategory | 'all'; label: string }[] = [
    { value: 'all', label: 'Tous les articles' },
    { value: 'evenementiel', label: 'Événementiel' },
    { value: 'communication', label: 'Communication' },
    { value: 'site-web', label: 'Site web' },
    { value: 'graphisme', label: 'Graphisme' }
  ];

  readonly activeCategory = signal<ArticleCategory | 'all'>('all');

  /** Articles du plus récent au plus ancien, filtrés par catégorie */
  readonly visibleArticles = computed(() => {
    const category = this.activeCategory();
    return [...ARTICLES]
      .sort((a, b) => b.date.localeCompare(a.date))
      .filter(article => category === 'all' || article.category === category);
  });

  ngOnInit() {
    this.seo.updateMetaTags({
      title: 'Blog communication & événementiel | Clémence Jomain',
      description: 'Événement d’entreprise, réseaux sociaux, site web, graphisme : des réponses concrètes aux questions que se posent les entreprises.',
      keywords: 'blog communication lyon, conseils événementiel entreprise, conseils réseaux sociaux, site vitrine petite entreprise',
      url: 'https://www.clemence-jomain.com/blog',
      image: 'https://www.clemence-jomain.com/images/og-image.jpg',
      page: 'blog'
    });
  }
}
