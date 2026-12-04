import { RenderMode, ServerRoute } from '@angular/ssr';
import { PROJECTS } from './pages/projects-page/projects.data';
import { ARTICLES } from './pages/blog-page/blog.data';

export const serverRoutes: ServerRoute[] = [
  {
    // Une page détaillée pré-générée par projet
    path: 'projects/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => PROJECTS.map(project => ({ slug: project.slug }))
  },
  {
    // Une page pré-générée par article de blog
    path: 'blog/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => ARTICLES.map(article => ({ slug: article.slug }))
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
