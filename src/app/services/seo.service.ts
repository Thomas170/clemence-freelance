import { Injectable, inject, DOCUMENT } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

type MetaConfig = {
  title: string;
  description: string;
  page: string;
  keywords?: string;
  image?: string;
  url?: string;
};

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  private meta = inject(Meta);
  private title = inject(Title);
  private document = inject(DOCUMENT);
  private readonly defaultImage = 'https://www.clemence-jomain.com/images/og-image.jpg';

  updateMetaTags(config: MetaConfig) {
    this.title.setTitle(config.title);

    this.meta.updateTag({ 
      name: 'description', 
      content: config.description 
    });

    if (config.keywords) {
      this.meta.updateTag({ 
        name: 'keywords', 
        content: config.keywords 
      });
    }

    this.setCanonical('https://www.clemence-jomain.com/' + (config.page ?? ''));

    // Open Graph (Facebook, LinkedIn)
    this.meta.updateTag({ 
      property: 'og:title', 
      content: config.title 
    });
    this.meta.updateTag({ 
      property: 'og:description', 
      content: config.description 
    });
    this.meta.updateTag({ 
      property: 'og:type', 
      content: 'website' 
    });
    
    const image = config.image || this.defaultImage;
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ name: 'twitter:image', content: image });

    if (config.url) {
      this.meta.updateTag({ 
        property: 'og:url', 
        content: config.url 
      });
    }

    // Twitter Card
    this.meta.updateTag({ 
      name: 'twitter:card', 
      content: 'summary_large_image' 
    });
    this.meta.updateTag({ 
      name: 'twitter:title', 
      content: config.title 
    });
    this.meta.updateTag({ 
      name: 'twitter:description', 
      content: config.description 
    });
  }

  private setCanonical(url: string) {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
