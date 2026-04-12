import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { PagesRoutingModule } from './pages-routing.module';
import { SharedModule } from '../shared/shared.module';

// Components
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ServicesComponent } from './services/services.component';
import { ContactComponent } from './contact/contact.component';
import { EventsComponent } from './events/events.component';
import { PublicLayoutComponent } from './public-layout.component';
import { MasterServicesComponent } from './master-services/master-services.component';
import { FeedbackComponent } from './feedback/feedback.component';

@NgModule({
  declarations: [
    HomeComponent,
    AboutComponent,
    ServicesComponent,
    ContactComponent,
    EventsComponent,
    PublicLayoutComponent,
    MasterServicesComponent,
    FeedbackComponent,
  ],
  imports: [CommonModule, PagesRoutingModule, SharedModule, ReactiveFormsModule],
})
export class PagesModule {}
