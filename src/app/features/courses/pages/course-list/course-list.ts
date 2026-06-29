import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { ToastService } from '../../../../core/services/toast.service';
import {
  DataTable,
  PriceSort,
  TableAction,
  TableActionEvent,
  TableColumn
} from '../../../../shared/components/data-table/data-table';
import { ConfirmationModal } from '../../../../shared/components/confirmation-modal/confirmation-modal';
import { LoadingSkeleton } from '../../../../shared/components/loading-skeleton/loading-skeleton';
import { Course, CourseStatus } from '../../models/course.model';
import { CourseService } from '../../services/course.service';

@Component({
  selector: 'app-course-list',
  imports: [FormsModule, RouterLink, DataTable, LoadingSkeleton, ConfirmationModal],
  templateUrl: './course-list.html',
  styleUrl: './course-list.scss'
})
export class CourseList implements OnInit {
  courses: Course[] = [];
  priceSort: PriceSort = 'default';
  loading = false;
  errorMessage = '';
  coursePendingDelete: Course | null = null;

  private courseSearchTerm = '';
  private selectedStatus: CourseStatus | '' = '';
  readonly statuses: CourseStatus[] = ['Active', 'Draft', 'Archived'];
  readonly columns: TableColumn[] = [
    { key: 'id', label: 'ID' },
    { key: 'courseName', label: 'Course Name' },
    { key: 'instructorName', label: 'Instructor Name' },
    { key: 'category', label: 'Category' },
    { key: 'duration', label: 'Duration' },
    { key: 'price', label: 'Price' },
    { key: 'status', label: 'Status' },
    { key: 'createdDate', label: 'Created Date' }
  ];
  readonly tableActions: TableAction[] = [
    { label: 'View', action: 'view' },
    { label: 'Edit', action: 'edit' },
    { label: 'Delete', action: 'delete', danger: true }
  ];

  private readonly router = inject(Router);
  private readonly courseService = inject(CourseService);
  private readonly toastService = inject(ToastService);

  get searchTerm(): string {
    return this.courseSearchTerm;
  }

  set searchTerm(value: string) {
    this.courseSearchTerm = value;
  }

  get statusFilter(): CourseStatus | '' {
    return this.selectedStatus;
  }

  set statusFilter(value: CourseStatus | '') {
    this.selectedStatus = value;
  }

  get filteredAndSortedCourses(): Course[] {
    const query = this.searchTerm.trim().toLowerCase();

    const filteredCourses = this.courses.filter((course) => {
      const matchesName = !query || course.courseName.toLowerCase().includes(query);
      const matchesStatus = !this.statusFilter || course.status === this.statusFilter;
      return matchesName && matchesStatus;
    });

    if (this.priceSort === 'lowest') {
      return [...filteredCourses].sort((first, second) => first.price - second.price);
    }

    if (this.priceSort === 'highest') {
      return [...filteredCourses].sort((first, second) => second.price - first.price);
    }

    return filteredCourses;
  }

  get tableData(): Record<string, unknown>[] {
    return this.filteredAndSortedCourses.map((course) => ({
      id: course.id,
      courseName: course.courseName,
      instructorName: course.instructorName,
      category: course.category,
      duration: course.duration,
      price: course.price,
      status: course.status,
      createdDate: course.createdDate
    }));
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
        error: (error: Error) => {
          this.errorMessage = error.message;
          this.toastService.error();
        }
      });
  }

  handleTableAction(event: TableActionEvent): void {
    const course = this.findCourseFromRow(event.row);

    if (!course) {
      return;
    }

    if (event.action === 'view') {
      this.router.navigate(['/courses', course.id]);
      return;
    }

    if (event.action === 'edit') {
      this.router.navigate(['/courses', course.id, 'edit']);
      return;
    }

    if (event.action === 'delete') {
      this.coursePendingDelete = course;
    }
  }

  cancelDelete(): void {
    this.coursePendingDelete = null;
  }

  confirmDelete(): void {
    if (!this.coursePendingDelete) {
      return;
    }

    const course = this.coursePendingDelete;
    this.loading = true;
    this.errorMessage = '';
    this.coursePendingDelete = null;

    this.courseService
      .deleteCourse(course.id)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: () => {
          this.courses = this.courses.filter((item) => item.id !== course.id);
          this.toastService.success('Course deleted successfully.');
        },
        error: (error: Error) => {
          this.errorMessage = error.message;
          this.toastService.error();
        }
      });
  }

  updatePriceSort(sort: PriceSort): void {
    this.priceSort = sort;
  }

  private findCourseFromRow(row: Record<string, unknown>): Course | undefined {
    return this.courses.find((course) => course.id === Number(row['id']));
  }
}
