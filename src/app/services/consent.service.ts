import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser, DOCUMENT } from '@angular/common';

export type ConsentChoice = 'granted' | 'denied';

/** Identifiant de la balise Google fournie par Google Analytics */
const GTM_ID = 'GTM-NLRPQKQC';
const STORAGE_KEY = 'cookie-consent';

/**
 * Consentement aux cookies de mesure d'audience (exigence CNIL) :
 * la balise Google n'est chargée qu'après un clic sur « Accepter ».
 */
@Injectable({ providedIn: 'root' })
export class ConsentService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly document = inject(DOCUMENT);
  private tagLoaded = false;

  /** Choix enregistré (null = pas encore répondu → le bandeau s'affiche) */
  readonly choice = signal<ConsentChoice | null>(null);
  /** Bandeau visible */
  readonly bannerOpen = signal(false);

  init() {
    if (!this.isBrowser) return;
    const saved = this.read();
    this.choice.set(saved);
    if (saved === 'granted') this.loadTag();
    this.bannerOpen.set(saved === null);
  }

  accept() {
    this.save('granted');
    this.loadTag();
  }

  refuse() {
    const wasGranted = this.choice() === 'granted';
    this.save('denied');
    if (wasGranted) {
      this.clearGoogleCookies();
      // Recharger pour décharger la balise déjà active
      this.document.defaultView?.location.reload();
    }
  }

  /** Rouvre le bandeau (lien « Gérer les cookies ») */
  openBanner() {
    this.bannerOpen.set(true);
  }

  private save(choice: ConsentChoice) {
    this.choice.set(choice);
    this.bannerOpen.set(false);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice, date: new Date().toISOString() }));
    } catch { /* stockage indisponible : le choix vaut pour cette visite */ }
  }

  private read(): ConsentChoice | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const { choice, date } = JSON.parse(raw);
      // La CNIL recommande de redemander le consentement au bout de 6 mois
      const sixMonths = 1000 * 60 * 60 * 24 * 182;
      if (!date || Date.now() - new Date(date).getTime() > sixMonths) return null;
      return choice === 'granted' || choice === 'denied' ? choice : null;
    } catch {
      return null;
    }
  }

  private loadTag() {
    if (!this.isBrowser || this.tagLoaded) return;
    this.tagLoaded = true;
    // Balise Google fournie par Google Analytics (les réglages sont gérés côté Analytics)
    const w = this.document.defaultView as any;
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer.push(arguments); };
    w.gtag('js', new Date());
    const script = this.document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    this.document.head.appendChild(script);
  }

  private clearGoogleCookies() {
    const host = this.document.defaultView?.location.hostname ?? '';
    const domains = ['', host, '.' + host.replace(/^www\./, '')];
    this.document.cookie.split(';').map(c => c.split('=')[0].trim())
      .filter(name => name.startsWith('_ga') || name.startsWith('_gid') || name.startsWith('_gat'))
      .forEach(name => domains.forEach(d => {
        this.document.cookie = `${name}=; Max-Age=0; path=/${d ? '; domain=' + d : ''}`;
      }));
  }
}
