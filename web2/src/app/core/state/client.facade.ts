import { Injectable, signal, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ClientApiService } from '../data/client-api.service';
import { Client } from '../domain';

@Injectable({ providedIn: 'root' })
export class ClientFacade {
  private api = inject(ClientApiService);

  clients = signal<Client[]>([]);
  loading = signal(false);

  loadAll(): void {
    this.loading.set(true);
    this.api.getAll().subscribe({
      next: clients => { this.clients.set(clients); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  create(dto: Partial<Client>): Observable<Client> {
    return this.api.create(dto).pipe(tap(() => this.loadAll()));
  }

  delete(id: number): Observable<void> {
    return this.api.delete(id).pipe(tap(() => this.loadAll()));
  }
}
