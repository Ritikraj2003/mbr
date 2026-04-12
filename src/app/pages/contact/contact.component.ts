import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  standalone: false
})
export class ContactComponent {
  contactForm: FormGroup;
  submitted = false;
  isSubmitting = false;

  constructor(private fb: FormBuilder, private apiService: ApiService) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9+ ]{10,15}$')]],
      email: ['', [Validators.required, Validators.email]],
      companyName: [''],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.isSubmitting = true;
      this.apiService.createContact(this.contactForm.value).subscribe({
        next: (res) => {
          console.log('API Response:', res);
          this.submitted = true;
          this.contactForm.reset();
          
          // Reset form control internal states so errors don't trigger
          Object.keys(this.contactForm.controls).forEach(key => {
            this.contactForm.get(key)?.setErrors(null);
          });
          
          this.isSubmitting = false;
          setTimeout(() => this.submitted = false, 5000);
        },
        error: (err) => {
          console.error('Error submitting form:', err);
          this.isSubmitting = false;
          alert('Failed to submit form. Please try again later.');
        }
      });
    }
  }
}
