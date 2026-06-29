import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { StateMessage } from '../../../../shared/components/state-message/state-message';
import { Course, CourseStatus } from '../../models/course.model';
import { CourseService } from '../../services/course.service';

@Component({
  selector: 'app-course-list',
  imports: [FormsModule, RouterLink, StateMessage],
  templateUrl: './course-list.html',
  styleUrl: './course-list.scss'
})
export class CourseList implements OnInit {
  courses: Course[] = [];
  searchTerm = '';
  statusFilter: CourseStatus | '' = '';
  loading = false;
  errorMessage = '';

  readonly statuses: CourseStatus[] = ['Active', 'Draft', 'Archived'];
  private readonly courseService = inject(CourseService);

  get filteredCourses(): Course[] {
    const query = this.searchTerm.trim().toLowerCase();

    return this.courses.filter((course) => {
      const matchesName = !query || course.courseName.toLowerCase().includes(query);
      const matchesStatus = !this.statusFilter || course.status === this.statusFilter;
      return matchesName && matchesStatus;
    });
  }

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.loading = true;
    this.errorMessage = '';

    this.courseService
      .getCourses()
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (courses) => (this.courses = courses),
        error: (error: Error) => (this.errorMessage = error.message)
      });
  }

  deleteCourse(course: Course): void {
    const confirmed = confirm(`Delete "${course.courseName}"?`);

    if (!confirmed) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.courseService
      .deleteCourse(course.id)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: () => (this.courses = this.courses.filter((item) => item.id !== course.id)),
        error: (error: Error) => (this.errorMessage = error.message)
      });
  }
}
