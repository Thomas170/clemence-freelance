import { Component, computed, DestroyRef, DOCUMENT, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { SeoService } from '../../services/seo.service';
import { UiPageLayoutComponent } from '../../shared/design/ui-page-layout/ui-page-layout.component';
import { UiButtonDirective } from '../../shared/directives/ui-button.directive';
import { UiFaq } from '../../shared/design/ui-faq/ui-faq';
import { ARTICLES } from '../blog-page/blog.data';

const SITE = 'https://www.clemence-jomain.com';

@Component({
  selector: 'app-article',
  imports: [UiPageLayoutComponent, UiButtonDirective, UiFaq, RouterLink],
  templateUrl: './article.component.html',
  styleUrl: './article.component.css'
})
export class ArticleComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private seo = inject(SeoService);
  private document = inject(DOCUMENT);

  private readonly slug = toSignal(this.route.paramMap.pipe(map(params => params.get('slug'))));

  readonly article = computed(() => ARTICLES.find(a => a.slug === this.slug()));

  readonly dateLabel = computed(() => {
    const article = this.article();
    if (!article) return '';
    const [y, m, d] = article.date.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  });

  constructor() {
    effect(() => {
      const article = this.article();
      if (!article) {
        this.router.navigate(['/blog']);
        return;
      }
      this.seo.updateMetaTags({
        title: article.seoTitle,
        description: article.seoDescription,
        keywords: article.keywords,
        url: `${SITE}/blog/${article.slug}`,
        image: `${SITE}/images/og-image.jpg`,
        page: `blog/${article.slug}`
      });
      this.setJsonLd({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.seoDescription,
        datePublished: article.date,
        inLanguage: 'fr-FR',
        image: SITE + article.image,
        mainEntityOfPage: `${SITE}/blog/${article.slug}`,
        author: { '@type': 'Person', name: 'Clémence Jomain', url: SITE },
        publisher: { '@type': 'Person', name: 'Clémence Jomain', url: SITE }
      });
    });

    inject(DestroyRef).onDestroy(() => this.document.getElementById('article-jsonld')?.remove());
  }

  /** Les liens internes du contenu naviguent sans recharger la page */
  onContentClick(event: MouseEvent) {
    const link = (event.target as HTMLElement).closest('a');
    const href = link?.getAttribute('href');
    if (!href || !href.startsWith('/') || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    this.router.navigateByUrl(href);
  }

  private setJsonLd(data: object) {
    let script = this.document.getElementById('article-jsonld') as HTMLScriptElement | null;
    if (!script) {
      script = this.document.createElement('script');
      script.id = 'article-jsonld';
      script.type = 'application/ld+json';
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }
}
