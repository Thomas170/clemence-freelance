import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiPageLayoutComponent } from "../../shared/design/ui-page-layout/ui-page-layout.component";
import { SeoService } from '../../services/seo.service';
import { UiDecor } from "../../shared/design/ui-decor/ui-decor";
import { UiTitleDirective } from "../../shared/directives/ui-title.directive";
import { UiBackground } from "../../shared/design/ui-background/ui-background";
import { UiButtonDirective } from "../../shared/directives/ui-button.directive";
import { UiInput } from "../../shared/design/ui-input/ui-input";
import { HttpClient } from '@angular/common/http';
import { UiToasterService } from '../../shared/design/ui-toaster/ui-toaster.service';

@Component({
  selector: 'app-contact',
  imports: [UiPageLayoutComponent, UiDecor, UiTitleDirective, UiBackground, UiButtonDirective, UiInput, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  private seo = inject(SeoService);
  private http = inject(HttpClient);
  readonly uiToasterService = inject(UiToasterService);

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
      title: 'Clémence - Freelance Communication à Lyon | Stratégie Digitale',
      description: 'Découvrez mes projets en communication et mes réalisations à Lyon.',
      keywords: 'freelance communication lyon, community manager lyon, stratégie digitale lyon, communication digitale rhône-alpes',
      url: 'https://clemence-jomain.com',
      image: 'https://clemence-jomain.com/me.png',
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
