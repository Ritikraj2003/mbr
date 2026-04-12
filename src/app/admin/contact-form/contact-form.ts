import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-contact-form',
  standalone: false,
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.scss',
})
export class ContactForm implements OnInit {
  contacts: any[] = [];
  isLoading = true;
  selectedContact: any = null;
  isModalOpen = false;

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadContacts();
  }

  loadContacts(): void {
    this.isLoading = true;
    this.cdr.detectChanges();
    
    this.apiService.getContacts().subscribe({
      next: (res: any) => {
        try {
          console.log('API Response:', res);
          
          if (Array.isArray(res)) {
            this.contacts = res;
          } else if (res && res.data && Array.isArray(res.data)) {
            this.contacts = res.data;
          } else if (res && res.contact && Array.isArray(res.contact)) {
            this.contacts = res.contact;
          } else {
            this.contacts = [];
            console.warn('Unexpected response structure', res);
          }
        } catch (e) {
          console.error("Error parsing response:", e);
        } finally {
          this.isLoading = false;
          this.cdr.detectChanges();
        }
      },
      error: (err) => {
        console.error('Error fetching contacts', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  deleteContact(id: number): void {
    if (confirm('Are you sure you want to delete this contact?')) {
      this.apiService.deleteContact(id).subscribe({
        next: () => {
          this.loadContacts();
        },
        error: (err) => {
          console.error('Error deleting contact', err);
        }
      });
    }
  }

  viewContact(contact: any): void {
    this.selectedContact = contact;
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.selectedContact = null;
  }
}
