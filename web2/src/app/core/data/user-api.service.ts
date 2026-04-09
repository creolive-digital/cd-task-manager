import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User, Team } from '../domain';

@Injectable({ providedIn: 'root' })
export class UserApiService {
  private http = inject(HttpClient);

  getAll(): Observable<User[]> {
    return this.http.get<User[]>(`${environment.apiUrl}/users`);
  }

  getTeams(): Observable<Team[]> {
    return this.http.get<Team[]>(`${environment.apiUrl}/teams`);
  }

  createTeam(dto: Partial<Team>): Observable<Team> {
    return this.http.post<Team>(`${environment.apiUrl}/teams`, dto);
  }
}
