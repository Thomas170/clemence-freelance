import { Component, computed, input, signal, ViewEncapsulation } from '@angular/core';

/**
 * Cartes côte à côte sur ordinateur (grille), slider sur téléphone (≤ 768px) :
 * défilement au doigt, flèches ← → et points indiquant la carte affichée.
 *
 * Utilisation : <ui-slider [count]="3" label="étapes"> <article>…</article> … </ui-slider>
 */
@Component({
  selector: 'ui-slider',
  templateUrl: './ui-slider.html',
  styleUrl: './ui-slider.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'ui-slider',
    '[style.--ui-slider-cols]': 'columns() ?? count()',
    '[style.--ui-slider-gap]': 'gap()',
  },
})
export class UiSlider {
  /** Nombre de cartes */
  readonly count = input.required<number>();
  /** Nombre de colonnes sur ordinateur (par défaut : une par carte) */
  readonly columns = input<number>();
  /** Espace entre les cartes sur ordinateur */
  readonly gap = input<string>('16px');
  /** Nom des éléments, pour l'accessibilité (ex. « service ») */
  readonly label = input<string>('élément');

  readonly active = signal(0);
  readonly dots = computed(() => Array.from({ length: this.count() }, (_, i) => i));

  onScroll(track: HTMLElement) {
    const cards = Array.from(track.children) as HTMLElement[];
    if (!cards.length) return;
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) {
      this.active.set(cards.length - 1);
      return;
    }
    const step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth;
    this.active.set(Math.round(track.scrollLeft / step));
  }

  goTo(track: HTMLElement, index: number) {
    const cards = Array.from(track.children) as HTMLElement[];
    if (!cards.length) return;
    const target = cards[Math.max(0, Math.min(index, cards.length - 1))];
    track.scrollTo({ left: target.offsetLeft - cards[0].offsetLeft, behavior: 'smooth' });
  }
}
