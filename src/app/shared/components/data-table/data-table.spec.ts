import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DataTable, TableActionEvent } from './data-table';

describe('DataTable', () => {
  let fixture: ComponentFixture<DataTable>;
  let component: DataTable;

  const tableData = Array.from({ length: 7 }, (_, index) => ({
    id: index + 1,
    courseName: `Course ${index + 1}`,
    price: (index + 1) * 100
  }));

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataTable]
    }).compileComponents();

    fixture = TestBed.createComponent(DataTable);
    component = fixture.componentInstance;
  });

  function renderTable(data: Record<string, unknown>[] = tableData): void {
    fixture.componentRef.setInput('columns', [
      { key: 'courseName', label: 'Course Name' },
      { key: 'price', label: 'Price' }
    ]);
    fixture.componentRef.setInput('data', data);
    fixture.componentRef.setInput('actions', [
      { label: 'View', action: 'view' },
      { label: 'Edit', action: 'edit' },
      { label: 'Delete', action: 'delete', danger: true }
    ]);
    fixture.componentRef.setInput('enablePagination', true);
    fixture.componentRef.setInput('initialPageSize', 5);
    fixture.detectChanges();
  }

  function actionEventFor(selector: string): TableActionEvent | undefined {
    let event: TableActionEvent | undefined;
    component.actionClicked.subscribe((value) => (event = value));

    fixture.debugElement.query(By.css(selector)).nativeElement.click();

    return event;
  }

  it('renders provided columns', () => {
    renderTable();

    const headings = fixture.debugElement.queryAll(By.css('th')).map((item) => item.nativeElement.textContent.trim());

    expect(headings).toContain('Course Name');
    expect(headings).toContain('Price');
  });

  it('renders only first page based on initialPageSize', () => {
    renderTable();

    expect(fixture.nativeElement.textContent).toContain('Course 1');
    expect(fixture.nativeElement.textContent).toContain('Course 5');
    expect(fixture.nativeElement.textContent).not.toContain('Course 6');
  });

  it('shows correct total items count', () => {
    renderTable();

    expect(fixture.nativeElement.textContent).toContain('Showing 1-5 of 7');
  });

  it('moves to next page', () => {
    renderTable();

    component.nextPage();
    fixture.detectChanges();

    expect(component.currentPage).toBe(2);
    expect(fixture.nativeElement.textContent).toContain('Course 6');
  });

  it('moves to previous page', () => {
    renderTable();

    component.nextPage();
    component.previousPage();
    fixture.detectChanges();

    expect(component.currentPage).toBe(1);
    expect(fixture.nativeElement.textContent).toContain('Course 1');
  });

  it('disables Previous on first page', () => {
    renderTable();

    const previousButton = fixture.nativeElement.querySelector('.pagination-actions button:first-child') as HTMLButtonElement;

    expect(previousButton.disabled).toBeTrue();
  });

  it('disables Next on last page', () => {
    renderTable();

    component.nextPage();
    fixture.detectChanges();
    const nextButton = fixture.nativeElement.querySelector('.pagination-actions button:last-child') as HTMLButtonElement;

    expect(nextButton.disabled).toBeTrue();
  });

  it('resets to page 1 when data input changes', () => {
    renderTable();
    component.nextPage();

    fixture.componentRef.setInput('data', tableData.slice(0, 3));
    fixture.detectChanges();

    expect(component.currentPage).toBe(1);
    expect(fixture.nativeElement.textContent).toContain('Showing 1-3 of 3');
  });

  it('updates page size and resets to page 1', () => {
    renderTable();
    component.nextPage();

    component.onPageSizeChange('10');
    fixture.detectChanges();

    expect(component.currentPage).toBe(1);
    expect(component.pageSize).toBe(10);
    expect(fixture.nativeElement.textContent).toContain('Showing 1-7 of 7');
  });

  it('hides pagination when loading is true', () => {
    renderTable();

    fixture.componentRef.setInput('loading', true);
    fixture.detectChanges();

    expect(fixture.debugElement.query(By.css('.pagination'))).toBeNull();
  });

  it('hides pagination when data is empty', () => {
    renderTable([]);

    expect(fixture.debugElement.query(By.css('.pagination'))).toBeNull();
    expect(fixture.nativeElement.textContent).toContain('No records found');
  });

  it('hides pagination when enablePagination is false', () => {
    renderTable();

    fixture.componentRef.setInput('enablePagination', false);
    fixture.detectChanges();

    expect(fixture.debugElement.query(By.css('.pagination'))).toBeNull();
    expect(fixture.nativeElement.textContent).toContain('Course 7');
  });

  it('emits view action', () => {
    renderTable();

    const event = actionEventFor('.action-button-view');

    expect(event?.action).toBe('view');
    expect(event?.row['id']).toBe(1);
  });

  it('emits edit action', () => {
    renderTable();

    const event = actionEventFor('.action-button-edit');

    expect(event?.action).toBe('edit');
    expect(event?.row['id']).toBe(1);
  });

  it('emits delete action', () => {
    renderTable();

    const event = actionEventFor('.action-button-delete');

    expect(event?.action).toBe('delete');
    expect(event?.row['id']).toBe(1);
  });
});
