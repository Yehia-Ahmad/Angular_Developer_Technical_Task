import { fakeAsync, tick } from '@angular/core/testing';
import { CourseService } from './course.service';
import { Course, CourseFormValue } from '../models/course.model';

describe('CourseService', () => {
  const storageKey = 'course-management-dashboard:courses';
  let storage: Record<string, string>;
  let service: CourseService;

  beforeEach(() => {
    storage = {};

    spyOn(localStorage, 'getItem').and.callFake((key: string) => storage[key] ?? null);
    spyOn(localStorage, 'setItem').and.callFake((key: string, value: string) => {
      storage[key] = value;
    });
    spyOn(localStorage, 'removeItem').and.callFake((key: string) => {
      delete storage[key];
    });
  });

  function createService(): CourseService {
    service = new CourseService();
    return service;
  }

  function readStoredCourses(): Course[] {
    return JSON.parse(storage[storageKey]) as Course[];
  }

  function sampleFormValue(overrides: Partial<CourseFormValue> = {}): CourseFormValue {
    return {
      courseName: 'TypeScript Basics',
      instructorName: 'Mona Hassan',
      category: 'Frontend',
      duration: 12,
      price: 900,
      status: 'Draft',
      description: '',
      ...overrides
    };
  }

  it('seeds default course when Local Storage is empty', () => {
    createService();

    expect(readStoredCourses()[0]).toEqual(
      jasmine.objectContaining({
        id: 1,
        courseName: 'Angular Fundamentals',
        instructorName: 'Ahmed Ali',
        category: 'Frontend',
        duration: 20,
        price: 1500,
        status: 'Active',
        createdDate: '2026-06-01'
      })
    );
  });

  it('gets all courses', fakeAsync(() => {
    createService();
    let courses: Course[] = [];

    service.getCourses().subscribe((result) => (courses = result));
    tick(150);

    expect(courses.length).toBe(1);
    expect(courses[0].courseName).toBe('Angular Fundamentals');
  }));

  it('adds a new course', fakeAsync(() => {
    createService();
    let course: Course | undefined;

    service.addCourse(sampleFormValue()).subscribe((result) => (course = result));
    tick(150);

    expect(course?.id).toBe(2);
    expect(readStoredCourses().length).toBe(2);
    expect(readStoredCourses()[1].courseName).toBe('TypeScript Basics');
  }));

  it('updates an existing course', fakeAsync(() => {
    createService();
    let course: Course | undefined;

    service
      .updateCourse(1, sampleFormValue({ courseName: 'Advanced Angular', status: 'Active' }))
      .subscribe((result) => (course = result));
    tick(150);

    expect(course?.courseName).toBe('Advanced Angular');
    expect(readStoredCourses()[0].status).toBe('Active');
  }));

  it('deletes a course', fakeAsync(() => {
    createService();

    service.deleteCourse(1).subscribe();
    tick(150);

    expect(readStoredCourses()).toEqual([]);
  }));

  it('returns a course by ID', fakeAsync(() => {
    createService();
    let course: Course | undefined;

    service.getCourseById(1).subscribe((result) => (course = result));
    tick(150);

    expect(course?.id).toBe(1);
    expect(course?.courseName).toBe('Angular Fundamentals');
  }));
});
