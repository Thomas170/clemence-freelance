import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../services/seo.service';
import { UiPageLayoutComponent } from '../../shared/design/ui-page-layout/ui-page-layout.component';
import { UiButtonDirective } from '../../shared/directives/ui-button.directive';
import { UiFaq } from '../../shared/design/ui-faq/ui-faq';
import { PROJECTS, ProjectType } from './projects.data';

type Testimonial = { text: string; name: string; role: string };

@Component({
  selector: 'app-projects',
  imports: [UiPageLayoutComponent, UiButtonDirective, UiFaq, RouterLink],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent implements OnInit {
  private seo = inject(SeoService);

  readonly filters: { type: ProjectType | 'all'; label: string }[] = [
    { type: 'all', label: 'Tous les projets' },
    { type: 'evenementiel', label: 'Événementiel' },
    { type: 'communication', label: 'Communication' },
    { type: 'site-web', label: 'Site web' },
    { type: 'graphisme', label: 'Graphisme' },
  ];

  /** Les projets sont définis dans projects.data.ts */
  readonly projects = PROJECTS;

  /** Témoignage mis en avant sous les projets (masqué tant qu'il est vide). */
  readonly testimonial: Testimonial | null = null;

  readonly activeFilter = signal<ProjectType | 'all'>('all');

  readonly visibleProjects = computed(() => {
    const filter = this.activeFilter();
    return filter === 'all' ? this.projects : this.projects.filter(project => project.type === filter);
  });

  ngOnInit() {
    this.seo.updateMetaTags({
      title: 'Réalisations - Clémence, Freelance Communication & Événementiel à Lyon',
      description: 'Événements d’entreprise, réseaux sociaux, sites web, supports print : découvrez des missions de communication et d’événementiel réalisées à Lyon et en région lyonnaise.',
      keywords: 'réalisations freelance communication lyon, portfolio événementiel lyon, projets communication entreprise lyon',
      url: 'https://clemence-jomain.com/projects',
      image: 'https://www.clemence-jomain.com/images/og-image.jpg',
      page: 'projects'
    });
  }
}
