import { Routes } from '@angular/router';
import { APP_ROUTES } from './app.routes.const';
import { ServicesComponent } from './pages/services-page/services.component';
import { HomeComponent } from './pages/home/home.component';
import { ContactComponent } from './pages/contact-page/contact.component';
import { TarifsComponent } from './pages/tarifs-page/tarifs.component';
import { BlogComponent } from './pages/blog-page/blog.component';
import { ProjectsComponent } from './pages/projects-page/projects.component';
import { ArticleComponent } from './pages/article-page/article.component';
import { ProjectDetailComponent } from './pages/project-detail/project-detail.component';
import { MentionsLegalesComponent } from './pages/legal-page/mentions-legales.component';
import { PolitiqueConfidentialiteComponent } from './pages/legal-page/politique-confidentialite.component';

export const routes: Routes = [
  { path: APP_ROUTES.home, component: HomeComponent },
  { path: APP_ROUTES.services, component: ServicesComponent },
  { path: APP_ROUTES.tarifs, component: TarifsComponent },
  { path: APP_ROUTES.projects, component: ProjectsComponent },
  { path: APP_ROUTES.projects + '/:slug', component: ProjectDetailComponent },
  { path: APP_ROUTES.blog, component: BlogComponent },
  { path: APP_ROUTES.blog + '/:slug', component: ArticleComponent },
  { path: APP_ROUTES.contact, component: ContactComponent },
  { path: APP_ROUTES.mentionsLegales, component: MentionsLegalesComponent },
  { path: APP_ROUTES.confidentialite, component: PolitiqueConfidentialiteComponent },
  { path: '**', redirectTo: APP_ROUTES.home }
];
