import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = environment.apiUrl || 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  getContacts(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/contact/getall`);
  }

  createContact(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/contact/create`, data);
  }

  deleteContact(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/contact/delete/${id}`);
  }

  // Feedback Endpoints
  getFeedbackStatus(token: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/feedback/status/${token}`);
  }

  submitFeedback(token: string, formData: FormData): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/feedback/submit/${token}`, formData);
  }

  getAllFeedback(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/feedback/all`);
  }

  sendFeedbackRequest(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/feedback/send`, data);
  }

  updateFeedbackActiveStatus(id: number, isActive: boolean): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/feedback/status/${id}`, { isActive });
  }

  getActiveFeedbacks(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/feedback/active`);
  }

  getImageUrl(filename: string): string {
    if (!filename) return '';
    // If it already starts with http, return it as is
    if (filename.startsWith('http')) return filename;
    
    // Ensure we have a clean base URL (strip trailing /api)
    const baseUrl = this.apiUrl.endsWith('/api') ? this.apiUrl.slice(0, -4) : this.apiUrl;
    
    // If filename already starts with 'uploads/', don't add it again
    if (filename.startsWith('uploads/')) {
      return `${baseUrl}/${filename}`;
    }
    
    return `${baseUrl}/uploads/${filename}`;
  }

  // Library Contact Endpoints
  getLibraryContacts(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/library-contact`);
  }

  getLibraryContactById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/library-contact/${id}`);
  }

  deleteLibraryContact(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/library-contact/${id}`);
  }
}
