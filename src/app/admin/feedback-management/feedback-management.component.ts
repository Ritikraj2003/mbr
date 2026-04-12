import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-feedback-management',
  templateUrl: './feedback-management.component.html',
  styleUrls: ['./feedback-management.component.scss'],
  standalone: false
})
export class FeedbackManagementComponent implements OnInit {
  feedbacks: any[] = [];
  isLoading = true;
  showRequestForm = false;
  requestForm: FormGroup;
  isSending = false;
  selectedFeedback: any = null;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {
    this.requestForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      customerName: ['', Validators.required],
      projectName: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.fetchFeedbacks();
  }

  fetchFeedbacks() {
    this.isLoading = true;
    this.cdr.detectChanges();
    
    this.apiService.getAllFeedback().subscribe({
      next: (res: any) => {
        console.log('Feedbacks fetched:', res);
        this.feedbacks = res.data || [];
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.error('Error fetching feedbacks', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  sendRequest() {
    if (this.requestForm.valid) {
      this.isSending = true;
      this.apiService.sendFeedbackRequest(this.requestForm.value).subscribe({
        next: () => {
          this.isSending = false;
          this.showRequestForm = false;
          this.requestForm.reset();
          this.fetchFeedbacks(); // Refresh list to show new pending request
          alert('Feedback request sent successfully!');
        },
        error: (err: any) => {
          this.isSending = false;
          alert('Failed to send request. Check console for details.');
          console.error(err);
        }
      });
    }
  }

  viewDetails(feedback: any) {
    this.selectedFeedback = this.selectedFeedback === feedback ? null : feedback;
  }

  getStarArray(rating: number): number[] {
    return Array(rating).fill(0);
  }

  toggleActiveStatus(feedback: any) {
    if (!feedback.isSubmitted) return;

    const originalStatus = feedback.isActive;
    feedback.isActive = !feedback.isActive; // Optimistic update

    this.apiService.updateFeedbackActiveStatus(feedback.id, feedback.isActive).subscribe({
      next: (res: any) => {
        console.log('Status updated successfully', res);
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.error('Failed to update status', err);
        feedback.isActive = originalStatus; // Rollback
        this.cdr.detectChanges();
        alert('Failed to update status. Please try again.');
      }
    });
  }

  getImageUrl(filename: string): string {
    return this.apiService.getImageUrl(filename);
  }
}
