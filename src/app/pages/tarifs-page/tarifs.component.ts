import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UiPageLayoutComponent } from '../../shared/design/ui-page-layout/ui-page-layout.component';
import { UiButtonDirective } from '../../shared/directives/ui-button.directive';
import { SeoService } from '../../services/seo.service';
import { UiFaq } from '../../shared/design/ui-faq/ui-faq';

type PriceLine = { label: string; price: string };

@Component({
  selector: 'app-tarifs',
  imports: [UiPageLayoutComponent, UiButtonDirective, UiFaq, RouterLink],
  templateUrl: './tarifs.component.html',
  styleUrl: './tarifs.component.css'
})
export class TarifsComponent implements OnInit {
  private seo = inject(SeoService);

  readonly summary = [
    { label: 'Événementiel', price: 'Dès 300€', anchor: 'evenementiel' },
    { label: 'Communication opérationnelle', price: 'Dès 350€', anchor: 'communication' },
    { label: 'Renfort comm’ & événementiel', price: 'Dès 200€ / jour', anchor: 'renfort' },
    { label: 'Accompagnement sur mesure', price: 'Dès 225€ / jour', anchor: 'sur-mesure' },
  ];

  readonly eventIncluded = [
    'Compréhension du besoin',
    'Concept et ligne directrice',
    'Cahier des charges',
    'Retroplanning',
    'Suivi du budget',
    'Recherche et coordination des prestataires',
    'Suivi des livrables',
    'Gestion de la logistique',
    'Coordination du jour J',
    'Gestion des imprévus',
  ];

  readonly eventLevels: PriceLine[] = [
    { label: 'Cadrage et recommandations', price: '300€' },
    { label: 'Coordination d’une partie du projet', price: '800€' },
    { label: 'Coordination avec présence le jour J', price: '1000€' },
    { label: 'Gestion complète de l’événement', price: 'dès 1800€ sur devis' },
  ];

  readonly comBase = [
    'Échange de cadrage',
    'Audit rapide de la communication existante',
    'Identification des priorités',
    'Recommandations personnalisées',
    'Plan d’action',
    'Coordination des premières actions',
  ];

  readonly comMonthly = [
    'Mini-planning éditorial',
    'Création de 4 contenus',
    'Rédaction des textes',
    'Création ou adaptation des visuels',
    'Programmation',
    'Bilan rapide',
  ];

  readonly comModules = [
    'Création de contenus', 'Réseaux sociaux', 'Newsletter',
    'Création de site web', 'Gestion et mise à jour de site web',
    'Support print', 'Graphisme', 'Montage vidéo', 'Suivi des performances',
  ];

  readonly comModulePrices: PriceLine[] = [
    { label: 'Landing page', price: 'dès 600€' },
    { label: 'Site vitrine', price: 'dès 1200€' },
    { label: 'Gestion de site web', price: 'dès 100€ / mois' },
    { label: 'Support graphique simple', price: 'dès 150€' },
    { label: 'Pack de plusieurs supports', price: 'dès 450€' },
  ];

  readonly renfortIncluded = [
    'Production de contenus',
    'Mise en page',
    'Création de supports',
    'Coordination de prestataires',
    'Gestion de projet',
    'Préparation d’événement',
    'Suivi des livrables',
    'Soutien en communication',
    'Renfort en marque blanche',
    'Appui ponctuel ou récurrent',
  ];

  readonly renfortDaily: PriceLine[] = [
    { label: 'Collaboration récurrente ou mission très cadrée', price: '200€ / jour' },
    { label: 'Mission ponctuelle standard', price: '225€ / jour' },
    { label: 'Mission complexe ou urgente', price: '250€ / jour' },
  ];

  readonly renfortLong: PriceLine[] = [
    { label: '3 jours', price: '600€' },
    { label: '5 jours', price: '1000€' },
    { label: '10 jours', price: 'dès 2000€' },
  ];

  readonly customItems = [
    'Communication et événementiel',
    'Création de site web et contenus',
    'Réseaux sociaux et support print',
    'Gestion de projet et renfort opérationnel',
    'Mission ponctuelle adaptée à votre besoin',
  ];

  ngOnInit() {
    this.seo.updateMetaTags({
      title: 'Tarifs - Clémence, Freelance Communication & Événementiel à Lyon',
      description: 'Des formules claires pour vos projets événementiels, de communication opérationnelle ou de renfort : repères de prix et devis ajusté à vos besoins.',
      keywords: 'tarif freelance communication lyon, prix chef de projet événementiel, tarif community manager lyon, renfort communication',
      url: 'https://clemence-jomain.com/tarifs',
      image: 'https://www.clemence-jomain.com/images/og-image.jpg',
      page: 'tarifs'
    });
  }
}
