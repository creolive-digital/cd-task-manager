import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ProjectService } from '../../../core/services/project.service';
import { Project } from '../../../core/models';
import { NewProjectDialogComponent } from './new-project-dialog.component';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    MatTableModule,
    MatChipsModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatTooltipModule
  ],
  templateUrl: './project-list.component.html',
  styleUrl: './project-list.component.scss'
})
export class ProjectListComponent implements OnInit {
  private projectService = inject(ProjectService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  projects = signal<Project[]>([]);
  loading = signal(true);
  displayedColumns = ['name', 'client', 'team', 'status', 'startDate', 'endDate', 'actions'];

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.loading.set(true);
    this.projectService.getAll().subscribe({
      next: (projects) => {
        this.projects.set(projects);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  openNewProjectDialog(): void {
    const ref = this.dialog.open(NewProjectDialogComponent, { width: '520px' });
    ref.afterClosed().subscribe(result => {
      if (result) {
        this.projectService.create(result).subscribe({
          next: () => {
            this.snackBar.open('Project created!', 'Close', { duration: 3000 });
            this.loadProjects();
          },
          error: (err) => this.snackBar.open(err?.error?.message || 'Failed to create project', 'Close', { duration: 3000 })
        });
      }
    });
  }

  deleteProject(project: Project): void {
    if (confirm(`Delete project "${project.name}"?`)) {
      this.projectService.delete(project.id).subscribe({
        next: () => {
          this.snackBar.open('Project deleted', 'Close', { duration: 3000 });
          this.loadProjects();
        },
        error: () => this.snackBar.open('Failed to delete project', 'Close', { duration: 3000 })
      });
    }
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      'Active': 'status-active',
      'OnHold': 'status-onhold',
      'Completed': 'status-completed',
      'Archived': 'status-archived'
    };
    return map[status] || '';
  }
}
