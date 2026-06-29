import { TestBed } from '@angular/core/testing';
import { Observable, firstValueFrom, isObservable } from 'rxjs';
import { ConfirmationService } from '../../../core/services/confirmation.service';
import { CanLeaveCourseForm, unsavedChangesGuard } from './unsaved-changes.guard';

describe('unsavedChangesGuard', () => {
  let confirmationService: ConfirmationService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ConfirmationService]
    });

    confirmationService = TestBed.inject(ConfirmationService);
  });

  function createComponent(dirty: boolean, submittedSuccessfully = false): CanLeaveCourseForm {
    return {
      canDeactivate: () => {
        if (!dirty || submittedSuccessfully) {
          return true;
        }

        return confirmationService.confirm({
          title: 'Unsaved Changes',
          message: 'You have unsaved changes. Are you sure you want to leave?',
          confirmLabel: 'Leave'
        });
      }
    };
  }

  function runGuard(component: CanLeaveCourseForm): boolean | Promise<boolean> {
    const result = unsavedChangesGuard(component, {} as never, {} as never, {} as never);
    return isObservable(result) ? firstValueFrom(result as Observable<boolean>) : (result as boolean);
  }

  it('allows navigation when form is clean', () => {
    expect(runGuard(createComponent(false))).toBeTrue();
  });

  it('allows navigation after successful submit', () => {
    expect(runGuard(createComponent(true, true))).toBeTrue();
  });

  it('opens confirmation modal when form is dirty', () => {
    const requests: unknown[] = [];
    confirmationService.request$.subscribe((request) => {
      if (request) {
        requests.push(request);
      }
    });

    runGuard(createComponent(true));

    expect(requests.length).toBe(1);
  });

  it('allows navigation when user confirms', async () => {
    const result = runGuard(createComponent(true)) as Promise<boolean>;

    confirmationService.resolve(true);

    await expectAsync(result).toBeResolvedTo(true);
  });

  it('blocks navigation when user cancels', async () => {
    const result = runGuard(createComponent(true)) as Promise<boolean>;

    confirmationService.resolve(false);

    await expectAsync(result).toBeResolvedTo(false);
  });
});
