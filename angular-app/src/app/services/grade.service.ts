import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Grade, GradeForm } from '../models/grade.model';

const API_URL = 'http://localhost:5250/api';

@Injectable({ providedIn: 'root' })
export class GradeService {
  constructor(private http: HttpClient) {}

  getAll(): Observable<Grade[]> {
    return this.http.get<Grade[]>(`${API_URL}/grades`);
  }

  getById(id: number): Observable<Grade> {
    return this.http.get<Grade>(`${API_URL}/grades/${id}`);
  }

  create(grade: GradeForm): Observable<Grade> {
    return this.http.post<Grade>(`${API_URL}/grades`, grade);
  }

  update(id: number, grade: GradeForm): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${API_URL}/grades/${id}`, grade);
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${API_URL}/grades/${id}`);
  }
}
