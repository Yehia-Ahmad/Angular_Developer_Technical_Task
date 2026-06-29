import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { ToastService } from '../../../../core/services/toast.service';
import { Course } from '../../models/course.model';
import { CourseService } from '../../services/course.service';
import { CourseList } from './course-list';

describe('CourseList', () => {
  let fixture: ComponentFixture<CourseList>;
  let component: CourseList;

  const courses: Course[] = [
    {
      id: 1,
      courseName: 'Angular Fundamentals',
      instructorName: 'Ahmed Ali',
      category: 'Frontend',
      duration: 20,
      price: 1500,
      status: 'Active',
      createdDate: '2026-06-01'
    },
    {
      id: 2,
      courseName: 'Node Basics',
      instructorName: 'Mona Hassan',
      category: 'Backend',
      duration: 12,
      price: 900,
      status: 'Draft',
      createdDate: '2026-06-02'
    },
    {
      id: 3,
      courseName: 'UI Design',
      instructorName: 'Omar Adel',
      category: 'Design',
      duration: 10,
      price: 1200,
      status: 'Active',
      createdDate: '2026-06-03'
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseList],
      providers: [
        provideRouter([]),
        {
          provide: CourseService,
          useValue: {
            getCourses: () => of(courses),
            deleteCourse: () => of(undefined)
          }
        },
        {
          provide: ToastService,
          useValue: {
            success: jasmine.createSpy('success'),
            error: jasmine.createSpy('error')
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CourseList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('filters by course name', () => {
    component.searchTerm = 'angular';

    expect(component.filteredAndSortedCourses.length).toBe(1);
    expect(component.filteredAndSortedCourses[0].courseName).toBe('Angular Fundamentals');
  });

  it('filters by status', () => {
    component.statusFilter = 'Active';

    expect(component.filteredAndSortedCourses.length).toBe(2);
    expect(component.filteredAndSortedCourses.every((course) => course.status === 'Active')).toBeTrue();
  });

  it('sorts by lowest price', () => {
    component.updatePriceSort('lowest');

    expect(component.filteredAndSortedCourses.map((course) => course.price)).toEqual([900, 1200, 1500]);
  });

  it('sorts by highest price', () => {
    component.updatePriceSort('highest');

    expect(component.filteredAndSortedCourses.map((course) => course.price)).toEqual([1500, 1200, 900]);
  });
});
