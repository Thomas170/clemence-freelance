import { Component, computed, DestroyRef, DOCUMENT, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { map } from 'rxjs';
import { SeoService } from '../../services/seo.service';
import { UiPageLayoutComponent } from '../../shared/design/ui-page-layout/ui-page-layout.component';
import { UiFaq } from '../../shared/design/ui-faq/ui-faq';
import { ARTICLES } from '../blog-page/blog.data';

const SITE = 'https://www.clemence-jomain.com';

type TocItem = { id: string; label: string };

/** Transforme un titre en identifiant d'ancre : "J-12 mois : …" → "j-12-mois" */
function slugify(text: string): string {
  return text
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&[a-z]+;/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

@Component({
  selector: 'app-article',
  imports: [UiPageLayoutComponent, UiFaq, RouterLink],
  templateUrl: './article.component.html',
  styleUrl: './article.component.css'
})
export class ArticleComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private seo = inject(SeoService);
  private document = inject(DOCUMENT);
  private sanitizer = inject(DomSanitizer);

  private readonly slug = toSignal(this.route.paramMap.pipe(map(params => params.get('slug'))));

  readonly article = computed(() => ARTICLES.find(a => a.slug === this.slug()));

  /** Titre découpé : partie normale + partie rose italique */
  readonly titleParts = computed(() => {
    const a = this.article();
    if (!a) return { main: '', highlight: '' };
    if (a.titleHighlight && a.title.endsWith(a.titleHighlight)) {
      return { main: a.title.slice(0, a.title.length - a.titleHighlight.length).replace(/\s+$/, ''), highlight: a.titleHighlight };
    }
    return { main: a.title, highlight: '' };
  });

  /** Libellé du fil d'Ariane (sans ponctuation finale) */
  readonly breadcrumbLabel = computed(() => this.titleParts().main.replace(/[,:\s]+$/, ''));

  /** Contenu avec une ancre sur chaque titre h2, et sommaire correspondant (hors encadrés) */
  private readonly parsed = computed(() => {
    const a = this.article();
    const toc: TocItem[] = [];
    if (!a) return { html: '', toc };
    let insideAside = false;
    const html = a.content.replace(/<aside[^>]*>|<\/aside>|<h2>([\s\S]*?)<\/h2>/g, (match, title?: string) => {
      if (match.startsWith('<aside')) { insideAside = true; return match; }
      if (match === '</aside>') { insideAside = false; return match; }
      const id = slugify(title ?? '');
      if (!insideAside) toc.push({ id, label: (title ?? '').replace(/<[^>]+>/g, '') });
      return `<h2 id="${id}">${title}</h2>`;
    });
    return { html, toc };
  });

  /** Contenu rédigé par nous (blog.data.ts) : on garde les ancres id des titres */
  readonly contentHtml = computed(() => this.sanitizer.bypassSecurityTrustHtml(this.parsed().html));
  readonly toc = computed(() => this.parsed().toc);

  /** Autres articles, les plus récents d'abord (3 maximum) */
  readonly related = computed(() => ARTICLES
    .filter(a => a.slug !== this.slug())
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3));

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
