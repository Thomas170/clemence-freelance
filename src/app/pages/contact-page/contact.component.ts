import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { UiPageLayoutComponent } from "../../shared/design/ui-page-layout/ui-page-layout.component";
import { SeoService } from '../../services/seo.service';
import { UiInput } from "../../shared/design/ui-input/ui-input";
import { HttpClient } from '@angular/common/http';
import { UiToasterService } from '../../shared/design/ui-toaster/ui-toaster.service';
import { UiFaq } from '../../shared/design/ui-faq/ui-faq';
import { PropertiesService } from '../../services/properties.service';

@Component({
  selector: 'app-contact',
  imports: [UiPageLayoutComponent, UiInput, UiFaq, FormsModule, RouterLink],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  private seo = inject(SeoService);
  private http = inject(HttpClient);
  readonly uiToasterService = inject(UiToasterService);

  readonly properties = inject(PropertiesService);

  /** Témoignage affiché sous les coordonnées (masqué tant qu'il est vide). Ex. : { text: '...', author: 'Prénom Nom, Fonction, Entreprise' } */
  readonly testimonial: { text: string; author: string } | null = null;

  isSubmitting = false;

  formData = {
    lastname: '',
    firstname: '',
    email: '',
    phone: '',
    message: '',
    website: ''
  };

  ngOnInit() {
    this.seo.updateMetaTags({
      title: 'Contact - Clémence, Freelance Communication & Événementiel à Lyon',
      description: 'Un projet de communication ou d’événement à Lyon ? Parlons-en : formulaire de contact, e-mail et téléphone.',
      keywords: 'contact freelance communication lyon, chef de projet événementiel lyon, devis communication lyon',
      url: 'https://clemence-jomain.com/contact',
      image: 'https://www.clemence-jomain.com/images/og-image.jpg',
      page: 'contact'
    });
  }

  onSubmit() {
    if (this.isSubmitting || this.formData.website) {
      return;
    }
    this.isSubmitting = true;

    const formUrl = 'https://docs.google.com/forms/u/0/d/e/1FAIpQLScrpdRga7NKr_UrCXPz2VyVSgOmhmpmVByYlHW2ZMtIV_kr_Q/formResponse';

    const body = new URLSearchParams({
      'entry.985359634': this.formData.lastname,
      'entry.1523200171': this.formData.firstname,
      'entry.563389224': this.formData.email,
      'entry.662749842': this.formData.phone,
      'entry.1498423706': this.formData.message,
    });

    this.http.post(formUrl, body.toString(), {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      responseType: 'text'
    }).subscribe({
      next: () => {
        console.log('Form envoyé');
        this.handleSuccess();
      },
      error: () => {
        console.log('Envoyé (Google bloque le CORS mais ça marche)');
        this.handleSuccess();
      },
    });
  }

  handleSuccess() {
    setTimeout(() => {
      this.isSubmitting = false;
    }, 1500);
    
    this.uiToasterService.show('Message envoyé !', 'success');
    this.formData = {
      lastname: '',
      firstname: '',
      email: '',
      phone: '',
      message: '',
      website: ''
    };
  }
}
