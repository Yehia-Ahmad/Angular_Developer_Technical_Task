import { Routes } from '@angular/router';
import { courseExistsGuard } from './features/courses/guards/course-exists.guard';
import { unsavedChangesGuard } from './features/courses/guards/unsaved-changes.guard';
import { CourseDetails } from './features/courses/pages/course-details/course-details';
import { CourseFormPage } from './features/courses/pages/course-form-page/course-form-page';
import { CourseList } from './features/courses/pages/course-list/course-list';

export const routes: Routes = [
  { path: '', redirectTo: 'courses', pathMatch: 'full' },
  { path: 'courses', component: CourseList },
  { path: 'courses/add', component: CourseFormPage, canDeactivate: [unsavedChangesGuard] },
  {
    path: 'courses/:id/edit',
    component: CourseFormPage,
    canActivate: [courseExistsGuard],
    canDeactivate: [unsavedChangesGuard]
  },
  { path: 'courses/:id', component: CourseDetails, canActivate: [courseExistsGuard] },
  { path: '**', redirectTo: 'courses' }
];
