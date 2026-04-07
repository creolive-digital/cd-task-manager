import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ClientService } from '../../../core/services/client.service';
import { Client } from '../../../core/models';
import { NewClientDialogComponent } from './new-client-dialog.component';

@Component({
  selector: 'app-client-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatDialogModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatTooltipModule
  ],
  templateUrl: './client-list.component.html',
  styleUrl: './client-list.component.scss'
})
export class ClientListComponent implements OnInit {
  private clientService = inject(ClientService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  allClients = signal<Client[]>([]);
  clients = signal<Client[]>([]);
  loading = signal(true);
  searchQuery = signal('');
  displayedColumns = ['name', 'company', 'email', 'phone', 'actions'];

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients(): void {
    this.loading.set(true);
    this.clientService.getAll().subscribe({
      next: (clients) => {
        this.allClients.set(clients);
        this.applyFilter();
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  applyFilter(): void {
    const q = this.searchQuery().toLowerCase();
    if (!q) {
      this.clients.set(this.allClients());
    } else {
      this.clients.set(this.allClients().filter(c =>
        c.name.toLowerCase().includes(q) ||
        (c.company && c.company.toLowerCase().includes(q)) ||
        (c.email && c.email.toLowerCase().includes(q))
      ));
    }
  }

  onSearch(query: string): void {
    this.searchQuery.set(query);
    this.applyFilter();
  }

  openNewClientDialog(): void {
    const ref = this.dialog.open(NewClientDialogComponent, { width: '460px' });
    ref.afterClosed().subscribe(result => {
      if (result) {
        this.clientService.create(result).subscribe({
          next: () => {
            this.snackBar.open('Client created!', 'Close', { duration: 3000 });
            this.loadClients();
          },
          error: (err) => this.snackBar.open(err?.error?.message || 'Failed to create client', 'Close', { duration: 3000 })
        });
      }
    });
  }

  deleteClient(client: Client): void {
    if (confirm(`Delete client "${client.name}"?`)) {
      this.clientService.delete(client.id).subscribe({
        next: () => {
          this.snackBar.open('Client deleted', 'Close', { duration: 3000 });
          this.loadClients();
        },
        error: () => this.snackBar.open('Failed to delete client', 'Close', { duration: 3000 })
      });
    }
  }
}
