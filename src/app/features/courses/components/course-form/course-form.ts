import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Course, CourseFormValue, CourseStatus } from '../../models/course.model';

const NUMBER_PATTERN = /^\d+(\.\d+)?$/;

@Component({
  selector: 'app-course-form',
  imports: [ReactiveFormsModule],
  templateUrl: './course-form.html',
  styleUrl: './course-form.scss'
})
export class CourseForm implements OnChanges {
  @Input() course: Course | null = null;
  @Input() submitting = false;
  @Output() saveCourse = new EventEmitter<CourseFormValue>();
  @Output() cancelForm = new EventEmitter<void>();

  readonly statuses: CourseStatus[] = ['Active', 'Draft', 'Archived'];
  private readonly formBuilder = inject(FormBuilder);

  readonly form = this.formBuilder.nonNullable.group({
    courseName: ['', [Validators.required, Validators.minLength(3)]],
    instructorName: ['', Validators.required],
    category: ['', Validators.required],
    duration: [null as number | null, [Validators.required, Validators.pattern(NUMBER_PATTERN), Validators.min(1)]],
    price: [null as number | null, [Validators.required, Validators.pattern(NUMBER_PATTERN), Validators.min(0)]],
    status: ['' as CourseStatus | '', Validators.required],
    description: ['', Validators.maxLength(500)]
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['course'] && this.course) {
      this.form.patchValue({
        courseName: this.course.courseName,
        instructorName: this.course.instructorName,
        category: this.course.category,
        duration: this.course.duration,
        price: this.course.price,
        status: this.course.status,
        description: this.course.description ?? ''
      });
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    this.saveCourse.emit({
      courseName: value.courseName.trim(),
      instructorName: value.instructorName.trim(),
      category: value.category.trim(),
      duration: Number(value.duration),
      price: Number(value.price),
      status: value.status as CourseStatus,
      description: value.description.trim()
    });
  }

  hasError(controlName: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }
}
