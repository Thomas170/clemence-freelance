import { Routes } from '@angular/router';
import { APP_ROUTES } from './app.routes.const';
import { ServicesComponent } from './pages/services-page/services.component';
import { HomeComponent } from './pages/home/home.component';
import { ContactComponent } from './pages/contact-page/contact.component';
import { TarifsComponent } from './pages/tarifs-page/tarifs.component';
import { BlogComponent } from './pages/blog-page/blog.component';

export const routes: Routes = [
  { path: APP_ROUTES.home, component: HomeComponent },
  { path: APP_ROUTES.services, component: ServicesComponent },
  { path: APP_ROUTES.tarifs, component: TarifsComponent },
  { path: APP_ROUTES.blog, component: BlogComponent },
  { path: APP_ROUTES.contact, component: ContactComponent },
  { path: '**', redirectTo: APP_ROUTES.home }
];
