import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JobTitle, JobTitleForm } from '../models/job-title.model';

const API_URL = 'http://localhost:5250/api';

@Injectable({ providedIn: 'root' })
export class JobTitleService {
  constructor(private http: HttpClient) {}

  getAll(): Observable<JobTitle[]> {
    return this.http.get<JobTitle[]>(`${API_URL}/job-titles`);
  }

  getById(id: number): Observable<JobTitle> {
    return this.http.get<JobTitle>(`${API_URL}/job-titles/${id}`);
  }

  create(jobTitle: JobTitleForm): Observable<JobTitle> {
    return this.http.post<JobTitle>(`${API_URL}/job-titles`, jobTitle);
  }

  update(id: number, jobTitle: JobTitleForm): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${API_URL}/job-titles/${id}`, jobTitle);
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${API_URL}/job-titles/${id}`);
  }
}
