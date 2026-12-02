export type ProjectType = 'evenementiel' | 'communication' | 'site-web' | 'graphisme';

export type Project = {
  /** Adresse de la page détaillée : /projects/<slug> */
  slug: string;
  /** Nom court du projet (fil d'Ariane), ex. « Salon Documation » */
  name: string;
  /** Filtre auquel le projet appartient */
  type: ProjectType;
  /** Étiquettes affichées (ex. « Événementiel », « Réseaux sociaux ») ; la première apparaît sur la carte */
  labels: string[];
  title: string;
  /** Fin du titre, affichée en rose italique sur la page détaillée (doit terminer « title ») */
  titleHighlight?: string;
  /** Phrase courte : client, besoin, résultat (carte + introduction de la page) */
  summary: string;
  /** Photo principale, dans public/images/projets/ */
  image?: string;
  imageAlt?: string;

  /** Bandeau d'informations de la page détaillée */
  client: { name: string; logo?: string };
  sector: string;
  /** Lieu et date, ex. « Paris — Mars 2026 » */
  placeAndDate?: string;
  service: string;

  /** 01 — Le besoin */
  need: string;
  /** 02 — Ma mission */
  mission: { intro: string; tasks: string[] };
  /** Photos supplémentaires affichées sous « Ma mission » (public/images/projets/) */
  gallery?: { src: string; alt: string }[];
  /** 03 — Résultat(s) */
  result: string;
  /** Chiffres clés (masqués s'il n'y en a pas). Ex. { value: '120', label: 'participants' } */
  stats?: { value: string; label: string }[];
  testimonial?: { text: string; author: string };
  /** Pack correspondant sur la page Tarifs */
  pack: { label: string; anchor: string };
};

/**
 * Réalisations affichées sur la page /projects (et leurs pages détaillées).
 * Pour ajouter un projet : copier un bloc ci-dessous, changer le slug et le contenu,
 * et déposer les photos dans public/images/projets/.
 */
export const PROJECTS: Project[] = [
  {
    slug: 'salon-documation',
    name: 'Salon Documation',
    type: 'evenementiel',
    labels: ['Événementiel', 'Communication'],
    title: 'Du stand aux posts LinkedIn : un salon piloté de A à Z',
    titleHighlight: 'un salon piloté de A à Z',
    summary: 'Comme chaque année, Efalia voulait être présent au salon Documation à Paris. Pour l’édition 2026, j’ai coordonné prestataires, supports et communication pour que l’équipe n’ait plus qu’à échanger avec les visiteurs.',
    image: 'salon-documation.webp',
    imageAlt: 'Clémence sur le stand Efalia au salon Documation',

    client: { name: 'Efalia', logo: '/images/client-efalia.png' },
    sector: 'Éditeur de solutions documentaires',
    placeAndDate: 'Paris Expo Porte de Versailles, Hall 4 — 8 et 9 avril 2026',
    service: 'Coordination, supports, communication et logistique',

    need: 'Comme chaque année, Efalia, éditeur de solutions documentaires, souhaitait être présent au salon Documation, les 8 et 9 avril 2026 à Paris Expo Porte de Versailles, pour rencontrer ses prospects et clients. L’enjeu : que l’équipe arrive sereine sur le stand, avec tout le nécessaire.',
    mission: {
      intro: 'J’ai coordonné l’ensemble du projet, de la préparation jusqu’au jour J :',
      tasks: [
        'Coordination des prestataires : lien entre les équipes internes et externes (goodies, graphiste, standiste)',
        'Supports visuels : création et suivi de production des cartes postales Efalia et des cartes de visite',
        'Création de contenus : posts LinkedIn et newsletters en amont du salon pour annoncer la présence d’Efalia et générer du trafic sur le stand',
        'Gestion de la logistique : transport du matériel, planning d’installation, coordination avec l’organisateur du salon, réservation de l’hôtel pour les équipes et du restaurant pour le soir',
      ],
    },
    result: 'Le jour J, tout était prêt. L’équipe commerciale a pu se concentrer sur l’essentiel : échanger avec les visiteurs ⭐️',
    pack: { label: 'pack événementiel', anchor: 'evenementiel' },
  },
];
