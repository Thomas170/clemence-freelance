export type ArticleCategory = 'evenementiel' | 'communication' | 'site-web' | 'graphisme';

export type Article = {
  slug: string;
  category: ArticleCategory;
  categoryLabel: string;
  title: string;
  /** Fin du titre affichée en rose italique, sur une nouvelle ligne */
  titleHighlight?: string;
  /** Date de publication au format AAAA-MM-JJ */
  date: string;
  readingTime: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  image: string;
  imageAlt: string;
  /** Contenu de l'article en HTML */
  content: string;
};

export const ARTICLES: Article[] = [
  {
    slug: 'retroplanning-salon-professionnel',
    category: 'evenementiel',
    categoryLabel: 'Événementiel',
    title: 'Préparer un salon professionnel : le rétroplanning d’une cheffe de projet, de J-12 mois à l’après-salon',
    titleHighlight: 'de J-12 mois à l’après-salon',
    date: '2026-12-04',
    readingTime: '7 min de lecture',
    summary: 'Inscription, stand, commandes, colis, kit de survie et bilan : mon rétroplanning pour préparer un salon professionnel sans mauvaise surprise.',
    seoTitle: 'Rétroplanning salon professionnel : de J-12 mois à l’après-salon | Clémence Jomain',
    seoDescription: 'Préparer un salon professionnel sans stress : mon rétroplanning de cheffe de projet événementiel, de l’inscription un an avant au bilan après le salon.',
    keywords: 'rétroplanning salon professionnel, préparer un salon professionnel, organiser un stand, logistique salon, cheffe de projet événementiel Lyon',
    image: '/images/blog/retroplanning-salon.webp',
    imageAlt: 'Illustration : fiche de rétroplanning d’un salon professionnel, de J-12 mois à l’après-salon',
    content: `
<h2>Un salon, ça se prépare souvent un an à l’avance</h2>
<p>Un salon professionnel réussi se joue bien avant l’ouverture des portes. Chaque année, je coordonne la présence d’Efalia sur des salons comme Documation à Paris ou le COTER Club. Et, quand on prépare une venue sur ces gros salons, la première action démarre souvent douze mois avant le jour J.</p>
<p>Dans cet article, je vous partage mon rétroplanning de cheffe de projet : ce que je fais, à quel moment, et les pièges que j’ai appris à éviter. Vous pourrez l’adapter à votre propre salon, que ce soit votre premier ou votre dixième. (Évidemment, chaque année, je trouve toujours des choses à ajuster.)</p>
<p class="highlight">Ma règle d’or tient en une phrase : coller aux dates butoirs de l’organisateur, et garder deux semaines de marge sur chacune.</p>

<h2>J-12 mois : (ré)inscription et choix du stand</h2>
<p>Tout commence par l’inscription. Pour un salon récurrent comme Documation, la réinscription se fait souvent dès la fin de l’édition précédente, soit un an avant.</p>
<p>Sur certains salons, c’est premier arrivé, premier servi. Je pense notamment au COTER Club : les commandes de mobilier et de bâches optionnelles pour les stands ont une deadline large, mais ces dernières partent vite. J’inscris donc mon client le jour même de l’ouverture, et j’essaie de commander les bâches et le mobilier de stand au plus tôt.</p>
<p>À ce stade, je fixe aussi :</p>
<ul>
  <li>la surface du stand ;</li>
  <li>le budget global ;</li>
  <li>l’équipe qui sera présente, pour anticiper l’hébergement.</li>
</ul>
<p><strong>L’hôtel, justement</strong> : pour un grand groupe, je réserve un an à l’avance. Pour quelques personnes, six mois suffisent. Pendant un salon, les hôtels autour du parc des expositions sont pris d’assaut.</p>

<h2>J-6 à J-4 mois : réunion exposants et dates butoirs</h2>
<p>Dans certains cas, quelques mois après l’inscription, les organisateurs réunissent les exposants (même si le guide de l’exposant est disponible ou envoyé avant). Pour le COTER Club, cette réunion a généralement lieu aux environs du mois de mars. C’est là qu’on peut poser nos questions tout en faisant un récap du guide de l’exposant et de ses deadlines.</p>
<p>Mon premier réflexe : vérifier chaque date butoir dans mon planning, en la ramenant deux semaines plus tôt. Commandes d’électricité, de mobilier, envoi des visuels, badges, livraison des colis… Tout y passe.</p>
<p>C’est aussi le moment de me programmer un rappel pour appeler le graphiste, retravailler les visuels et, je l’espère, les rendre en avance. Le gros du travail commence vraiment ici. Pour le COTER Club, il s’étale de janvier à juin ; pour Documation, c’était plutôt de décembre à mars pour l’édition 2026 (l’édition 2027 se déroulant en juin, les dates seront donc plutôt similaires à celles du COTER).</p>

<h2>J-4 à J-1 mois : les commandes qui ne pardonnent pas</h2>
<p>Certaines productions prennent du temps, et un retard ici ne se rattrape pas. Voici mes délais habituels :</p>
<div class="table-wrapper">
<table>
  <thead>
    <tr><th>Quoi</th><th>Lancement</th><th>À savoir</th></tr>
  </thead>
  <tbody>
    <tr><td>Goodies en impression 3D</td><td>3 mois avant</td><td>Souvent produits par le client lui-même : je cale le calendrier avec lui. S’il faut les commander, prenez trois mois d’avance au cas où il y aurait des retards.</td></tr>
    <tr><td>Impressions (cartes postales, cartes de visite, kakémonos…)</td><td>1 à 2 mois avant</td><td>2 mois quand je m’organise bien, mais on se le dit : on fait des efforts chaque année !</td></tr>
    <tr><td>Visuels du stand</td><td>2 mois avant</td><td>Prévoyez les allers-retours avec le client ou le graphiste avant la validation finale. Comme ça, on envoie les fichiers dans les temps.</td></tr>
    <tr><td>Hôtel</td><td>6 à 12 mois avant</td><td>12 mois pour un grand groupe et/ou un hôtel très proche du lieu de l’événement, s’il est prisé.</td></tr>
  </tbody>
</table>
</div>
<p>J’en profite pour réserver le restaurant du soir pour l’équipe. Après une journée debout sur un stand, personne n’a envie de chercher une table à 21 h.</p>

<h2>J-2 mois à J-1 semaine : faire venir du monde</h2>
<p>Un beau stand vide ne sert à rien. En parallèle de la logistique, je prépare la communication autour du salon :</p>
<ul>
  <li>annoncer la présence sur LinkedIn et sur le site, avec le numéro de stand, et publier d’autres posts quand certains collaborateurs de mon client prennent la parole ;</li>
  <li>envoyer les invitations aux clients et prospects, avec leur badge gratuit quand l’organisateur en fournit ;</li>
  <li>briefer l’équipe sur les messages clés et les rendez-vous déjà calés.</li>
</ul>
<p>L’objectif : que l’équipe n’ait plus qu’à échanger avec les visiteurs le jour J.</p>

<div class="cta-box">
  <p class="cta-box-title">Un salon à préparer, sans y laisser toute votre énergie ?</p>
  <p>L’organisation de salons fait partie de mon accompagnement événementiel : je peux tout piloter de A à Z, ou seulement les étapes qui vous pèsent.</p>
  <a class="cta-box-button" href="/tarifs#evenementiel">Voir les tarifs</a>
</div>

<h2>La logistique des colis : mon pire cauchemar</h2>
<p>Soyons honnêtes : une fois sur trois, j’ai un colis perdu. Même quand tout est prévu.</p>
<p>Sur l’un des derniers événements que j’ai organisés en 2026, j’avais tout prévu en amont pour que les colis arrivent en avance. Le transporteur m’assure les avoir livrés. Sur place, mes collègues ne trouvent rien. J’ai enchaîné les appels dès 8 h du matin : le transporteur, puis trois interlocuteurs différents sur le salon. L’après-midi, le colis a fini par réapparaître. Ouf ! (Ce n’est pas toujours le cas, malheureusement.)</p>
<p>Ce que j’en retiens :</p>
<ul>
  <li><strong>envoyer tôt</strong>, pour avoir le temps de chercher si ça se passe mal ;</li>
  <li><strong>garder sous la main</strong> le numéro de suivi et les contacts du transporteur et de l’organisation ;</li>
  <li><strong>rester aimable</strong>, même quand le stress monte. Les gens sur place sont bien plus enclins à vous aider quand vous restez polie et patiente. (Je sais, ce n’est pas toujours facile.)</li>
  <li><strong>toujours prévoir le retour en amont</strong>, parce que c’est embêtant de tout gérer à distance le dernier jour.</li>
</ul>

<h2>Le jour J : mon kit de survie</h2>
<p>Le jour du salon, il y a toujours un imprévu. Mon kit tient dans un sac, et il m’a sauvée plus d’une fois :</p>
<ul>
  <li>du scotch ;</li>
  <li>un cutter ;</li>
  <li>un chargeur ;</li>
  <li>mon téléphone, pour gérer les urgences ;</li>
  <li>des mouchoirs ;</li>
  <li>les goodies à portée de main, pour les distribuer sans chercher.</li>
</ul>
<p>Rien de spectaculaire, mais c’est exactement ce qui manque au moment où on en a besoin.</p>

<h2>Après le salon : ne pas laisser retomber le soufflé</h2>
<p>Le salon ne s’arrête pas à la fermeture des portes. Dans les jours qui suivent :</p>
<ul>
  <li>vérifier que tous les colis sont bien rentrés la semaine suivante ;</li>
  <li>transmettre les contacts récoltés à l’équipe commerciale pour les relances ;</li>
  <li>caler deux réunions :
    <ul>
      <li>le bilan à S+1 : ce qui a marché, ce qui a coincé, ce qu’on change l’an prochain ;</li>
      <li>le ROI à M+6 : les retours des leads, les sujets qui intéressent pour la prochaine édition.</li>
    </ul>
  </li>
</ul>
<p>Et la boucle recommence : la réinscription n’est jamais très loin.</p>

<aside class="encadre">
  <h3>Premier salon ou deux salons en même temps ?</h3>
  <p><strong>Si c’est votre premier salon</strong>, gardez le même rétroplanning, mais lisez le guide de l’exposant en entier dès réception. Toutes les dates butoirs y sont, et les découvrir trop tard coûte cher.</p>
  <p><strong>Si vous menez deux salons de front</strong>, comme moi avec Documation et le COTER Club pour l’édition 2027, prenez un peu plus d’avance. Les périodes de préparation se chevauchent, et les urgences arrivent en même temps. Un planning unique, avec les dates des deux salons et deux semaines de marge partout, évite bien des sueurs froides.</p>
</aside>

<h2>En résumé</h2>
<p>Préparer un salon professionnel, c’est surtout une question d’anticipation : s’inscrire tôt, coller aux dates de l’organisateur avec deux semaines de marge, lancer les productions longues en premier, et prévoir le kit qui sauve le jour J.</p>
<p><strong>Le bonus</strong> : avoir une deuxième personne qui suit, en cas d’oubli !</p>
<p>Pour voir ce rétroplanning appliqué à un vrai salon, découvrez <a href="/projects/salon-documation">comment j’ai coordonné la présence d’Efalia à Documation 2026</a>.</p>
<p>Vous avez un salon en vue et pas le temps de tout gérer ? Je peux m’en occuper de A à Z, ou seulement sur les étapes qui vous pèsent. Jetez un œil à <a href="/services#evenementiel">mes services en événementiel</a> et à <a href="/tarifs#evenementiel">mes formules</a>, ou <a href="/contact">parlons-en directement</a>.</p>
`
  }
];
