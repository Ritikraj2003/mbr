import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-library-contact',
  templateUrl: './library-contact.html',
  styleUrls: ['./library-contact.scss'],
  standalone: false
})
export class LibraryContact implements OnInit {
  contacts: any[] = [];
  isLoading = true;
  selectedContact: any = null;

  @ViewChild('viewContactModal') viewContactModal!: TemplateRef<any>;

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef,
    private modalService: NgbModal
  ) {}

  ngOnInit(): void {
    this.loadContacts();
  }

  loadContacts(): void {
    this.isLoading = true;
    this.apiService.getLibraryContacts().subscribe({
      next: (res: any) => {
        this.contacts = Array.isArray(res) ? res : res.data || res.contact || [];
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching library contacts', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  deleteContact(id: number): void {
    if (confirm('Are you sure you want to delete this contact?')) {
      this.apiService.deleteLibraryContact(id).subscribe({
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
    this.modalService.open(this.viewContactModal, { centered: true, size: 'lg' });
  }
}
