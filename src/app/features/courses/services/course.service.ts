import { Injectable } from '@angular/core';
import { Observable, delay, of, throwError } from 'rxjs';
import { Course, CourseFormValue } from '../models/course.model';

const STORAGE_KEY = 'course-management-dashboard:courses';

const SAMPLE_COURSE: Course = {
  id: 1,
  courseName: 'Angular Fundamentals',
  instructorName: 'Ahmed Ali',
  category: 'Frontend',
  duration: 20,
  price: 1500,
  status: 'Active',
  createdDate: '2026-06-01'
};

@Injectable({ providedIn: 'root' })
export class CourseService {
  constructor() {
    this.seedCourses();
  }

  getCourses(): Observable<Course[]> {
    return this.wrap(() => this.readCourses());
  }

  getCourseById(id: number): Observable<Course> {
    return this.wrap(() => {
      const course = this.readCourses().find((item) => item.id === id);

      if (!course) {
        throw new Error('Course not found.');
      }

      return course;
    });
  }

  addCourse(value: CourseFormValue): Observable<Course> {
    return this.wrap(() => {
      const courses = this.readCourses();
      const course: Course = {
        ...value,
        id: this.getNextId(courses),
        createdDate: this.getToday()
      };

      this.writeCourses([...courses, course]);
      return course;
    });
  }

  updateCourse(id: number, value: CourseFormValue): Observable<Course> {
    return this.wrap(() => {
      const courses = this.readCourses();
      const index = courses.findIndex((course) => course.id === id);

      if (index === -1) {
        throw new Error('Course not found.');
      }

      const updatedCourse: Course = {
        ...courses[index],
        ...value
      };

      const nextCourses = [...courses];
      nextCourses[index] = updatedCourse;
      this.writeCourses(nextCourses);

      return updatedCourse;
    });
  }

  deleteCourse(id: number): Observable<void> {
    return this.wrap(() => {
      const courses = this.readCourses();
      const nextCourses = courses.filter((course) => course.id !== id);

      if (nextCourses.length === courses.length) {
        throw new Error('Course not found.');
      }

      this.writeCourses(nextCourses);
    });
  }

  private seedCourses(): void {
    if (!localStorage.getItem(STORAGE_KEY)) {
      this.writeCourses([SAMPLE_COURSE]);
    }
  }

  private readCourses(): Course[] {
    const rawCourses = localStorage.getItem(STORAGE_KEY);

    if (!rawCourses) {
      return [];
    }

    try {
      return JSON.parse(rawCourses) as Course[];
    } catch {
      throw new Error('Unable to read saved courses.');
    }
  }

  private writeCourses(courses: Course[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
  }

  private getNextId(courses: Course[]): number {
    return courses.length ? Math.max(...courses.map((course) => course.id)) + 1 : 1;
  }

  private getToday(): string {
    return new Date().toISOString().slice(0, 10);
  }

  private wrap<T>(callback: () => T): Observable<T> {
    try {
      return of(callback()).pipe(delay(150));
    } catch (error) {
      return throwError(() => error).pipe(delay(150));
    }
  }
}
