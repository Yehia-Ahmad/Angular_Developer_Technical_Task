import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs';
import { StateMessage } from '../../../../shared/components/state-message/state-message';
import { Course } from '../../models/course.model';
import { CourseService } from '../../services/course.service';

@Component({
  selector: 'app-course-details',
  imports: [StateMessage],
  templateUrl: './course-details.html',
  styleUrl: './course-details.scss'
})
export class CourseDetails implements OnInit {
  course: Course | null = null;
  loading = false;
  errorMessage = '';

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly courseService = inject(CourseService);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadCourse(id);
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
