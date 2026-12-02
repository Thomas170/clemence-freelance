import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export type FaqItem = { question: string; answer: string };

// FAQ : brouillon basé sur les infos du site, à relire et ajuster.
export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Quels types de projets accompagnez-vous ?',
    answer: 'J’accompagne les entreprises sur leurs événements professionnels (séminaires, conventions, inaugurations, salons…) et sur leur communication opérationnelle : contenus, réseaux sociaux, supports print et digitaux, coordination des prestataires.'
  },
  {
    question: 'Combien coûte un accompagnement ?',
    answer: 'Chaque projet est différent. Vous trouverez des repères de prix sur la page Tarifs, et après un premier échange je vous propose un devis ajusté à vos besoins.'
  },
  {
    question: 'Travaillez-vous uniquement à Lyon ?',
    answer: 'Je suis basée à Lyon et j’interviens principalement en région lyonnaise, notamment pour la coordination d’événements sur place. Une partie de la communication peut se faire à distance.'
  },
  {
    question: 'Pouvez-vous intervenir en renfort d’une agence ?',
    answer: 'Oui, j’interviens en renfort ponctuel ou récurrent auprès d’agences et d’équipes internes, y compris en marque blanche.'
  },
  {
    question: 'Comment se passe un premier échange ?',
    answer: 'On prend le temps de parler de votre projet, de vos objectifs et de vos contraintes (autour d’un café si vous êtes à Lyon !). Je reviens ensuite vers vous avec une proposition adaptée.'
  }
];

@Component({
  selector: 'ui-faq',
  imports: [RouterLink],
  templateUrl: './ui-faq.html',
  styleUrl: './ui-faq.css'
})
export class UiFaq {
  readonly items = FAQ_ITEMS;
  readonly openIndex = signal<number | null>(null);

  toggle(index: number) {
    this.openIndex.update(current => (current === index ? null : index));
  }
}
