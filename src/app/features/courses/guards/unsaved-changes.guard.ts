import { CanDeactivateFn } from '@angular/router';
import { Observable } from 'rxjs';

export interface CanLeaveCourseForm {
  canDeactivate: () => boolean | Observable<boolean>;
}

export const unsavedChangesGuard: CanDeactivateFn<CanLeaveCourseForm> = (component) => {
  return component.canDeactivate();
};
