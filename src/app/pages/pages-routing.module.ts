import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PublicLayoutComponent } from './public-layout.component';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ServicesComponent } from './master-services/services/services.component';

import { Seo } from './master-services/all-services/seo/seo';
import { GoogleAds } from './master-services/all-services/google-ads/google-ads';
import { SocialMedia } from './master-services/all-services/social-media/social-media';
import { WebsiteDevelopment } from './master-services/all-services/website-development/website-development';
import { ContactComponent } from './contact/contact.component';
import { EventsComponent } from './events/events.component';
import { FeedbackComponent } from './feedback/feedback.component';

const routes: Routes = [
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'about', component: AboutComponent },
      { path: 'services', component: ServicesComponent },
      { path: 'services/seo', component: Seo },
      { path: 'services/google-ads', component: GoogleAds },
      { path: 'services/social-media', component: SocialMedia },
      { path: 'services/website-development', component: WebsiteDevelopment },

      { path: 'contact', component: ContactComponent },
      { path: 'events', component: EventsComponent },
      { path: '', redirectTo: 'home', pathMatch: 'full' }
    ]
  },
  { path: 'feedback/:token', component: FeedbackComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagesRoutingModule { }
