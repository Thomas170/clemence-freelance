import { RenderMode, ServerRoute } from '@angular/ssr';
import { PROJECTS } from './pages/projects-page/projects.data';

export const serverRoutes: ServerRoute[] = [
  {
    // Une page détaillée pré-générée par projet
    path: 'projects/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => PROJECTS.map(project => ({ slug: project.slug }))
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
