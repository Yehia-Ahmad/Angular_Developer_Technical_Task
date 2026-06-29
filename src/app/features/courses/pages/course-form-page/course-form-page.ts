import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, finalize } from 'rxjs';
import { ConfirmationService } from '../../../../core/services/confirmation.service';
import { ToastService } from '../../../../core/services/toast.service';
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
  @ViewChild(CourseForm) private courseForm?: CourseForm;

  course: Course | null = null;
  loading = false;
  submitting = false;
  errorMessage = '';
  private submittedSuccessfully = false;

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly courseService = inject(CourseService);
  private readonly toastService = inject(ToastService);
  private readonly confirmationService = inject(ConfirmationService);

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

    request
      .pipe(finalize(() => (this.submitting = false)))
      .subscribe({
        next: () => {
          this.submittedSuccessfully = true;
          this.toastService.success(
            this.isEditMode ? 'Course updated successfully.' : 'Course created successfully.'
          );
          this.router.navigateByUrl('/courses');
        },
        error: (error: Error) => {
          this.errorMessage = error.message;
          this.toastService.error();
        }
      });
  }

  backToList(): void {
    this.router.navigateByUrl('/courses');
  }

  canDeactivate(): boolean | Observable<boolean> {
    if (this.submittedSuccessfully || !this.courseForm?.form.dirty) {
      return true;
    }

    return this.confirmationService.confirm({
      title: 'Unsaved Changes',
      message: 'You have unsaved changes. Are you sure you want to leave?',
      confirmLabel: 'Leave'
    });
  }

  private loadCourse(id: number): void {
    this.loading = true;
    this.errorMessage = '';

    this.courseService
      .getCourseById(id)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (course) => (this.course = course),
        error: (error: Error) => {
          this.errorMessage = error.message;
          this.toastService.error();
        }
      });
  }
}
