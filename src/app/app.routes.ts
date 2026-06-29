import { Routes } from '@angular/router';
import { CourseDetails } from './features/courses/pages/course-details/course-details';
import { CourseFormPage } from './features/courses/pages/course-form-page/course-form-page';
import { CourseList } from './features/courses/pages/course-list/course-list';

export const routes: Routes = [
  { path: '', redirectTo: 'courses', pathMatch: 'full' },
  { path: 'courses', component: CourseList },
  { path: 'courses/add', component: CourseFormPage },
  { path: 'courses/:id', component: CourseDetails },
  { path: 'courses/:id/edit', component: CourseFormPage },
  { path: '**', redirectTo: 'courses' }
];
