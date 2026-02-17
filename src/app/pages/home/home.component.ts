import { Component, inject, OnInit } from '@angular/core';
import { SeoService } from '../../services/seo.service';
import { UiPageLayoutComponent } from "../../shared/design/ui-page-layout/ui-page-layout.component";
import { UiTitleDirective } from "../../shared/directives/ui-title.directive";
import { UiDecor } from "../../shared/design/ui-decor/ui-decor";
import { UiBackground } from "../../shared/design/ui-background/ui-background";
import { UiCard } from "../../shared/design/ui-card/ui-card";
import { UiButtonDirective } from "../../shared/directives/ui-button.directive";
import { UiImage } from "../../shared/design/ui-image/ui-image";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  imports: [
    UiPageLayoutComponent,
    UiTitleDirective,
    UiDecor,
    UiBackground,
    UiCard,
    UiButtonDirective,
    UiImage,
    RouterLink
],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  private seo = inject(SeoService);

  ngOnInit() {
    this.seo.updateMetaTags({
      title: 'Clémence - Freelance Communication à Lyon | Stratégie Digitale',
      description: 'Freelance en communication à Lyon spécialisée en stratégie digitale, community management et création de contenu. Accompagnement personnalisé pour votre visibilité.',
      keywords: 'freelance communication lyon, community manager lyon, stratégie digitale lyon, communication digitale rhône-alpes',
      url: 'https://clemence-jomain.com',
      image: 'https://clemence-jomain.com/me.png',
      page: ''
    });
  }

  openMail() {
    const email = encodeURIComponent('clemence.jomain@icloud.com')
    const subject = encodeURIComponent('Demande de contact');

    window.location.href = "mailto:" + email + "?subject=" + subject;
  }

  scrollToBottom() {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: 'smooth'
    });
  }
}
