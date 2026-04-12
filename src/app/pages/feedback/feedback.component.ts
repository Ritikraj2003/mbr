import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-feedback',
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.scss'],
  standalone: false
})
export class FeedbackComponent implements OnInit {
  feedbackForm: FormGroup;
  token: string | null = null;
  rating = 0;
  hoverRating = 0;
  imagePreview: string | null = null;
  selectedFile: File | null = null;
  isSubmitting = false;
  isSuccess = false;
  isLoading = true;
  isInvalidToken = false;
  projectInfo: any = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private apiService: ApiService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.feedbackForm = this.fb.group({
      customerName: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(10)]],
      rating: [0, [Validators.required, Validators.min(0.5)]]
    });
  }

  ngOnInit(): void {
    this.token = this.route.snapshot.paramMap.get('token');
    if (this.token) {
      this.fetchFeedbackStatus();
    }
  }

  fetchFeedbackStatus() {
    if (!this.token) {
      this.isLoading = false;
      this.isInvalidToken = true;
      return;
    }

    this.isLoading = true;
    this.apiService.getFeedbackStatus(this.token).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        if (res.success && res.data) {
          const data = res.data;
          this.projectInfo = data;
          this.feedbackForm.patchValue({ customerName: data.customerName });
          if (data.isSubmitted) {
            this.isSuccess = true;
          }
        } else if (res.message === 'Feedback already submitted') {
          this.isSuccess = true;
        } else if (res.message === 'Invalid feedback link') {
          this.isInvalidToken = true;
        }
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        this.isLoading = false;
        console.error('Error fetching feedback status', err);
        const errorMsg = err.error?.message;
        
        if (errorMsg === 'Feedback already submitted') {
          this.isSuccess = true;
        } else if (errorMsg === 'Invalid feedback link') {
          this.isInvalidToken = true;
        } else {
          // Default error handling
          this.isInvalidToken = true;
        }
        this.cdr.detectChanges();
      }
    });
  }

  setRating(val: number) {
    this.rating = val;
    this.feedbackForm.patchValue({ rating: val });
  }

  getRatingLabel(val: number): string {
    if (val >= 4.5) return 'Excellent';
    if (val >= 3.5) return 'Very Good';
    if (val >= 2.5) return 'Good';
    if (val >= 1.5) return 'Fair';
    if (val >= 0.5) return 'Poor';
    return '';
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      // Use URL.createObjectURL for near-instant preview instead of reading file data
      this.imagePreview = URL.createObjectURL(file);
      this.cdr.detectChanges();
    }
  }

  onSubmit() {
    if (this.feedbackForm.valid && this.token) {
      this.isSubmitting = true;

      const formData = new FormData();
      formData.append('customerName', this.feedbackForm.value.customerName);
      formData.append('description', this.feedbackForm.value.description);
      formData.append('rating', this.feedbackForm.value.rating.toString());
      if (this.selectedFile) {
        formData.append('image', this.selectedFile);
      }

      this.apiService.submitFeedback(this.token, formData).subscribe({
        next: () => {
          this.isSubmitting = false;
          this.isSuccess = true;
          window.scrollTo(0, 0);
          this.cdr.detectChanges();
        },
        error: (err: any) => {
          this.isSubmitting = false;
          alert('Failed to submit feedback. Please try again later.');
          this.cdr.detectChanges();
        }
      });
    }
  }
}
