import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ContactSubmission } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/contactSubmissions';

  submitContact(form: ContactSubmission): Observable<ContactSubmission> {
    const submission = { ...form, date: new Date().toISOString() };
    return this.http.post<ContactSubmission>(this.apiUrl, submission);
  }
}
