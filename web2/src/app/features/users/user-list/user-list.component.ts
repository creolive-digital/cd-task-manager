import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { UserFacade } from '../../../core/state/user.facade';
import { getRoleClass, getInitials } from '../../../shared/utils/style.utils';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatTableModule, MatChipsModule, MatIconModule,
    MatButtonModule, MatInputModule, MatFormFieldModule, MatProgressSpinnerModule
  ],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss'
})
export class UserListComponent implements OnInit {
  private facade = inject(UserFacade);

  loading = this.facade.loading;
  searchQuery = signal('');

  users = computed(() => {
    const q = this.searchQuery().toLowerCase();
    if (!q) return this.facade.users();
    return this.facade.users().filter(u =>
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.role.toLowerCase().includes(q)
    );
  });

  displayedColumns = ['avatar', 'name', 'email', 'role', 'team'];

  ngOnInit(): void {
    this.facade.loadAll();
  }

  onSearch(query: string): void { this.searchQuery.set(query); }

  getRoleClass = getRoleClass;
  getInitials = getInitials;
}
