import { Component, inject, OnInit, signal, computed } from '@angular/core';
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
import { ClientFacade } from '../../../core/state/client.facade';
import { Client } from '../../../core/domain';
import { NewClientDialogComponent } from './new-client-dialog.component';

@Component({
  selector: 'app-client-list',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatTableModule, MatIconModule, MatButtonModule,
    MatInputModule, MatFormFieldModule, MatDialogModule, MatProgressSpinnerModule,
    MatSnackBarModule, MatTooltipModule
  ],
  templateUrl: './client-list.component.html',
  styleUrl: './client-list.component.scss'
})
export class ClientListComponent implements OnInit {
  private facade = inject(ClientFacade);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  loading = this.facade.loading;
  searchQuery = signal('');

  clients = computed(() => {
    const q = this.searchQuery().toLowerCase();
    if (!q) return this.facade.clients();
    return this.facade.clients().filter(c =>
      c.name.toLowerCase().includes(q) ||
      (c.company && c.company.toLowerCase().includes(q)) ||
      (c.email && c.email.toLowerCase().includes(q))
    );
  });

  displayedColumns = ['name', 'company', 'email', 'phone', 'actions'];

  ngOnInit(): void {
    this.facade.loadAll();
  }

  onSearch(query: string): void { this.searchQuery.set(query); }

  openNewClientDialog(): void {
    const ref = this.dialog.open(NewClientDialogComponent, { width: '460px' });
    ref.afterClosed().subscribe(result => {
      if (result) {
        this.facade.create(result).subscribe({
          next: () => this.snackBar.open('Client created!', 'Close', { duration: 3000 }),
          error: err => this.snackBar.open(err?.error?.message || 'Failed to create client', 'Close', { duration: 3000 })
        });
      }
    });
  }

  deleteClient(client: Client): void {
    if (confirm(`Delete client "${client.name}"?`)) {
      this.facade.delete(client.id).subscribe({
        next: () => this.snackBar.open('Client deleted', 'Close', { duration: 3000 }),
        error: () => this.snackBar.open('Failed to delete client', 'Close', { duration: 3000 })
      });
    }
  }
}
