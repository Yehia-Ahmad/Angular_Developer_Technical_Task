import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { ToastService } from '../../../core/services/toast.service';
import { CourseService } from '../services/course.service';

export const courseExistsGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const courseService = inject(CourseService);
  const toastService = inject(ToastService);
  const id = Number(route.paramMap.get('id'));

  if (!Number.isFinite(id)) {
    toastService.error('Course not found');
    return router.parseUrl('/courses');
  }

  return courseService.getCourseById(id).pipe(
    map(() => true),
    catchError(() => {
      toastService.error('Course not found');
      return of(router.parseUrl('/courses'));
    })
  );
};
