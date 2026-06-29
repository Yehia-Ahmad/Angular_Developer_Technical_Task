import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, Router, convertToParamMap } from '@angular/router';
import { isObservable, firstValueFrom, of, throwError } from 'rxjs';
import { ToastService } from '../../../core/services/toast.service';
import { Course } from '../models/course.model';
import { CourseService } from '../services/course.service';
import { courseExistsGuard } from './course-exists.guard';

describe('courseExistsGuard', () => {
  let courseService: jasmine.SpyObj<CourseService>;
  let toastService: jasmine.SpyObj<ToastService>;
  let router: Router;

  beforeEach(() => {
    courseService = jasmine.createSpyObj<CourseService>('CourseService', ['getCourseById']);
    toastService = jasmine.createSpyObj<ToastService>('ToastService', ['error']);

    TestBed.configureTestingModule({
      providers: [
        { provide: CourseService, useValue: courseService },
        { provide: ToastService, useValue: toastService },
        {
          provide: Router,
          useValue: {
            parseUrl: jasmine.createSpy('parseUrl').and.callFake((url: string) => ({ redirectedTo: url }))
          }
        }
      ]
    });

    router = TestBed.inject(Router);
  });

  function routeWithId(id: string): ActivatedRouteSnapshot {
    return {
      paramMap: convertToParamMap({ id })
    } as ActivatedRouteSnapshot;
  }

  async function runGuard(route: ActivatedRouteSnapshot): Promise<unknown> {
    const result = TestBed.runInInjectionContext(() => courseExistsGuard(route, {} as never));
    return isObservable(result) ? firstValueFrom(result) : result;
  }

  it('allows navigation when course exists', async () => {
    const course: Course = {
      id: 1,
      courseName: 'Angular Fundamentals',
      instructorName: 'Ahmed Ali',
      category: 'Frontend',
      duration: 20,
      price: 1500,
      status: 'Active',
      createdDate: '2026-06-01'
    };
    courseService.getCourseById.and.returnValue(of(course));

    await expectAsync(runGuard(routeWithId('1'))).toBeResolvedTo(true);
  });

  it('redirects to Courses List when course does not exist', async () => {
    courseService.getCourseById.and.returnValue(throwError(() => new Error('Course not found.')));

    const result = await runGuard(routeWithId('99'));

    expect(router.parseUrl).toHaveBeenCalledWith('/courses');
    expect(result).toEqual({ redirectedTo: '/courses' });
  });

  it('shows toast when course does not exist', async () => {
    courseService.getCourseById.and.returnValue(throwError(() => new Error('Course not found.')));

    await runGuard(routeWithId('99'));

    expect(toastService.error).toHaveBeenCalledWith('Course not found');
  });
});
