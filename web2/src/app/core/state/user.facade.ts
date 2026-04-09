import { Injectable, signal, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { UserApiService } from '../data/user-api.service';
import { User, Team } from '../domain';

@Injectable({ providedIn: 'root' })
export class UserFacade {
  private api = inject(UserApiService);

  users = signal<User[]>([]);
  teams = signal<Team[]>([]);
  loading = signal(false);

  loadAll(): void {
    this.loading.set(true);
    this.api.getAll().subscribe({
      next: users => { this.users.set(users); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  loadTeams(): void {
    this.api.getTeams().subscribe({
      next: teams => this.teams.set(teams)
    });
  }

  createTeam(dto: Partial<Team>): Observable<Team> {
    return this.api.createTeam(dto).pipe(tap(() => this.loadTeams()));
  }
}
