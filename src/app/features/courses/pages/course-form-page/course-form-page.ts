import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs';
import { StateMessage } from '../../../../shared/components/state-message/state-message';
import { CourseForm } from '../../components/course-form/course-form';
import { Course, CourseFormValue } from '../../models/course.model';
import { CourseService } from '../../services/course.service';

@Component({
  selector: 'app-course-form-page',
  imports: [CourseForm, StateMessage],
  templateUrl: './course-form-page.html',
  styleUrl: './course-form-page.scss'
})
export class CourseFormPage implements OnInit {
  course: Course | null = null;
  loading = false;
  submitting = false;
  errorMessage = '';

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly courseService = inject(CourseService);

  get courseId(): number | null {
    const id = this.route.snapshot.paramMap.get('id');
    return id ? Number(id) : null;
  }

  get isEditMode(): boolean {
    return this.courseId !== null;
  }

  ngOnInit(): void {
    if (this.courseId !== null) {
      this.loadCourse(this.courseId);
    }
  }

  saveCourse(value: CourseFormValue): void {
    this.submitting = true;
    this.errorMessage = '';

    const request =
      this.courseId === null
        ? this.courseService.addCourse(value)
        : this.courseService.updateCourse(this.courseId, value);

    request.pipe(finalize(() => (this.submitting = false))).subscribe({
      next: () => this.router.navigateByUrl('/courses'),
      error: (error: Error) => (this.errorMessage = error.message)
    });
  }

  backToList(): void {
    this.router.navigateByUrl('/courses');
  }

  private loadCourse(id: number): void {
    this.loading = true;
    this.errorMessage = '';

    this.courseService
      .getCourseById(id)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (course) => (this.course = course),
        error: (error: Error) => (this.errorMessage = error.message)
      });
  }
}
