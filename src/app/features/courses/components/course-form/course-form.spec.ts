import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CourseForm } from './course-form';

describe('CourseForm', () => {
  let fixture: ComponentFixture<CourseForm>;
  let component: CourseForm;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseForm]
    }).compileComponents();

    fixture = TestBed.createComponent(CourseForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  function fillValidForm(): void {
    component.form.setValue({
      courseName: 'Angular Fundamentals',
      instructorName: 'Ahmed Ali',
      category: 'Frontend',
      duration: 20,
      price: 1500,
      status: 'Active',
      description: ''
    });
  }

  it('is invalid when required fields are empty', () => {
    expect(component.form.invalid).toBeTrue();
  });

  it('requires Course Name to be at least 3 characters', () => {
    fillValidForm();
    component.form.controls.courseName.setValue('Ng');

    expect(component.form.controls.courseName.hasError('minlength')).toBeTrue();
    expect(component.form.invalid).toBeTrue();
  });

  it('requires Duration to be greater than 0', () => {
    fillValidForm();
    component.form.controls.duration.setValue(0);

    expect(component.form.controls.duration.hasError('min')).toBeTrue();
    expect(component.form.invalid).toBeTrue();
  });

  it('requires Price to be minimum 0', () => {
    fillValidForm();
    component.form.controls.price.setValue(-1);

    expect(component.form.controls.price.hasError('min')).toBeTrue();
    expect(component.form.invalid).toBeTrue();
  });

  it('allows Description to be optional', () => {
    fillValidForm();
    component.form.controls.description.setValue('');

    expect(component.form.valid).toBeTrue();
  });

  it('rejects Description longer than 500 characters', () => {
    fillValidForm();
    component.form.controls.description.setValue('a'.repeat(501));

    expect(component.form.controls.description.hasError('maxlength')).toBeTrue();
    expect(component.form.invalid).toBeTrue();
  });

  it('becomes valid when all required fields are valid', () => {
    fillValidForm();

    expect(component.form.valid).toBeTrue();
  });
});
