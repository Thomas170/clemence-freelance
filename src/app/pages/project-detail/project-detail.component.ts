import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { SeoService } from '../../services/seo.service';
import { UiPageLayoutComponent } from '../../shared/design/ui-page-layout/ui-page-layout.component';
import { UiButtonDirective } from '../../shared/directives/ui-button.directive';
import { UiFaq } from '../../shared/design/ui-faq/ui-faq';
import { UiSlider } from '../../shared/design/ui-slider/ui-slider';
import { PROJECTS } from '../projects-page/projects.data';

@Component({
  selector: 'app-project-detail',
  imports: [UiPageLayoutComponent, UiButtonDirective, UiFaq, UiSlider, RouterLink],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.css'
})
export class ProjectDetailComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private seo = inject(SeoService);

  private readonly slug = toSignal(this.route.paramMap.pipe(map(params => params.get('slug'))));

  readonly project = computed(() => PROJECTS.find(p => p.slug === this.slug()));

  /** Projet suivant dans la liste (aucun s'il n'y a qu'un seul projet) */
  readonly nextProject = computed(() => {
    const index = PROJECTS.findIndex(p => p.slug === this.slug());
    if (index < 0 || PROJECTS.length < 2) return undefined;
    return PROJECTS[(index + 1) % PROJECTS.length];
  });

  constructor() {
    effect(() => {
      const project = this.project();
      if (!project) {
        this.router.navigate(['/projects']);
        return;
      }
      this.seo.updateMetaTags({
        title: `${project.name} - Réalisations | Clémence, Freelance Communication & Événementiel à Lyon`,
        description: project.summary,
        keywords: 'réalisation freelance communication lyon, projet événementiel, ' + project.labels.join(', ').toLowerCase(),
        url: `https://clemence-jomain.com/projects/${project.slug}`,
        // Image de partage générale (JPG, compatible LinkedIn/WhatsApp)
        image: 'https://www.clemence-jomain.com/images/og-image.jpg',
        page: `projects/${project.slug}`
      });
    });
  }
}
