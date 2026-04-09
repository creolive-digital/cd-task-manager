import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ProjectFacade } from '../../../core/state/project.facade';
import { Project } from '../../../core/domain';
import { NewProjectDialogComponent } from './new-project-dialog.component';
import { getProjectStatusClass } from '../../../shared/utils/style.utils';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [
    CommonModule, DatePipe, MatTableModule, MatChipsModule, MatIconModule,
    MatButtonModule, MatDialogModule, MatProgressSpinnerModule, MatSnackBarModule, MatTooltipModule
  ],
  templateUrl: './project-list.component.html',
  styleUrl: './project-list.component.scss'
})
export class ProjectListComponent implements OnInit {
  private facade = inject(ProjectFacade);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  projects = this.facade.projects;
  loading = this.facade.loading;
  displayedColumns = ['name', 'client', 'team', 'status', 'startDate', 'endDate', 'actions'];

  ngOnInit(): void {
    this.facade.loadAll();
  }

  openNewProjectDialog(): void {
    const ref = this.dialog.open(NewProjectDialogComponent, { width: '520px' });
    ref.afterClosed().subscribe(result => {
      if (result) {
        this.facade.create(result).subscribe({
          next: () => this.snackBar.open('Project created!', 'Close', { duration: 3000 }),
          error: err => this.snackBar.open(err?.error?.message || 'Failed to create project', 'Close', { duration: 3000 })
        });
      }
    });
  }

  deleteProject(project: Project): void {
    if (confirm(`Delete project "${project.name}"?`)) {
      this.facade.delete(project.id).subscribe({
        next: () => this.snackBar.open('Project deleted', 'Close', { duration: 3000 }),
        error: () => this.snackBar.open('Failed to delete project', 'Close', { duration: 3000 })
      });
    }
  }

  getStatusClass = getProjectStatusClass;
}
