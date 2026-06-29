# Course Management Dashboard

Course Management Dashboard is a small Angular application for managing course records in an educational platform.

## Technologies

- Angular 20
- TypeScript
- Angular Routing
- Reactive Forms
- RxJS
- SCSS
- Browser Local Storage

## Features

- View all courses in a responsive table.
- Search courses by Course Name.
- Filter courses by Status.
- Sort courses by price using Default, Lowest Price, or Highest Price.
- Paginate filtered and sorted course results.
- Add new courses with reactive form validation.
- Edit existing courses using the same course form.
- Delete courses after confirmation.
- View course details.
- Reusable table component.
- Loading skeleton for the Courses List page.
- Toast notifications for create, update, delete, and operation errors.
- Route guards for invalid course IDs and unsaved course form changes.
- Loading, empty, and error states.

## Installation

```bash
npm install
```

## Running the Project

```bash
npm start
```

The application runs with Angular's development server. Open the URL printed in the terminal, usually `http://localhost:4200/`.

## Unit Tests

Run the basic Jasmine and Karma test suite with:

```bash
npm test
```

## Bonus Features

- Reusable table component.
- Loading skeleton.
- Toast notifications.
- Confirmation modal.
- Sorting by price.
- Pagination.
- Basic unit tests.
- Route Guards:
  - Course Exists Guard redirects invalid course IDs back to the Courses List page.
  - Unsaved Changes Guard asks before leaving dirty add/edit course forms.

## Local Storage

The application stores course records in browser Local Storage under the key `course-management-dashboard:courses`.

When the app runs for the first time and no course data exists, it seeds Local Storage with this sample course:

- Course Name: Angular Fundamentals
- Instructor Name: Ahmed Ali
- Category: Frontend
- Duration: 20
- Price: 1500
- Status: Active
- Created Date: 2026-06-01

All create, read, update, and delete operations are performed against Local Storage.

## Assumptions

- New courses use the current date as `createdDate`.
- Course categories are entered as text because the task requires the field but does not define a fixed category list.
