import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { PagesRoutingModule } from './pages-routing.module';
import { SharedModule } from '../shared/shared.module';

// Components
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ServicesComponent } from './master-services/services/services.component';
import { ContactComponent } from './contact/contact.component';
import { EventsComponent } from './events/events.component';
import { PublicLayoutComponent } from './public-layout.component';

import { FeedbackComponent } from './feedback/feedback.component';
import { Seo } from './master-services/all-services/seo/seo';
import { GoogleAds } from './master-services/all-services/google-ads/google-ads';
import { SocialMedia } from './master-services/all-services/social-media/social-media';
import { WebsiteDevelopment } from './master-services/all-services/website-development/website-development';

@NgModule({
  declarations: [
    HomeComponent,
    AboutComponent,
    ServicesComponent,
    ContactComponent,
    EventsComponent,
    PublicLayoutComponent,

    FeedbackComponent,
    Seo,
    GoogleAds,
    SocialMedia,
    WebsiteDevelopment,
  ],
  imports: [CommonModule, PagesRoutingModule, SharedModule, ReactiveFormsModule],
})
export class PagesModule {}
