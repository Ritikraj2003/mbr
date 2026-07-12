import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { AdminRoutingModule } from './admin-routing.module';
import { SharedModule } from '../shared/shared.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

import { LoginComponent } from './login/login.component';
import { AdminLayoutComponent } from './layout/admin-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ContactForm } from './contact-form/contact-form';
import { FeedbackManagementComponent } from './feedback-management/feedback-management.component';
import { LibraryContact } from './library-contact/library-contact';

@NgModule({
  declarations: [
    LoginComponent,
    AdminLayoutComponent,
    DashboardComponent,
    ContactForm,
    FeedbackManagementComponent,
    LibraryContact,
  ],
  imports: [CommonModule, AdminRoutingModule, ReactiveFormsModule, SharedModule, NgbModule],
})
export class AdminModule {}
