import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { StateMessage } from '../state-message/state-message';

export type PriceSort = 'default' | 'lowest' | 'highest';

export interface TableColumn {
  key: string;
  label: string;
}

export interface TableAction {
  label: string;
  action: string;
  danger?: boolean;
}

export interface TableActionEvent {
  action: string;
  row: Record<string, unknown>;
}

@Component({
  selector: 'app-data-table',
  imports: [StateMessage],
  templateUrl: './data-table.html',
  styleUrl: './data-table.scss'
})
export class DataTable implements OnChanges {
  @Input() columns: TableColumn[] = [];
  @Input() data: Record<string, unknown>[] = [];
  @Input() actions: TableAction[] = [];
  @Input() loading = false;
  @Input() loadingMessage = 'Loading data';
  @Input() emptyTitle = 'No records found';
  @Input() emptyMessage = '';
  @Input() enablePriceSorting = false;
  @Input() priceSort: PriceSort = 'default';
  @Input() enablePagination = true;
  @Input() pageSizeOptions: number[] = [5, 10, 20];
  @Input() initialPageSize = 5;

  @Output() actionClicked = new EventEmitter<TableActionEvent>();
  @Output() priceSortChange = new EventEmitter<PriceSort>();

  currentPage = 1;
  pageSize = this.initialPageSize;
  private dataFingerprint = '';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['initialPageSize']) {
      this.pageSize = this.initialPageSize;
      this.currentPage = 1;
    }

    if (changes['data']) {
      const nextFingerprint = this.getDataFingerprint();

      if (nextFingerprint !== this.dataFingerprint) {
        this.dataFingerprint = nextFingerprint;
        this.currentPage = 1;
      }

      this.keepPageInRange();
    }
  }

  getCellValue(row: Record<string, unknown>, key: string): string {
    const value = row[key];
    return value === null || value === undefined ? '' : String(value);
  }

  get totalItems(): number {
    return this.data.length;
  }

  get totalPages(): number {
    return Math.max(Math.ceil(this.data.length / this.pageSize), 1);
  }

  get startIndex(): number {
    return (this.currentPage - 1) * this.pageSize;
  }

  get endIndex(): number {
    return this.startIndex + this.pageSize;
  }

  get paginatedData(): Record<string, unknown>[] {
    if (!this.enablePagination) {
      return this.data;
    }

    return this.data.slice(this.startIndex, this.endIndex);
  }

  get showingFrom(): number {
    return this.data.length === 0 ? 0 : this.startIndex + 1;
  }

  get showingTo(): number {
    return Math.min(this.endIndex, this.data.length);
  }

  get showPagination(): boolean {
    return this.enablePagination && !this.loading && this.data.length > 0;
  }

  onPriceSortChange(value: string): void {
    this.priceSortChange.emit(value as PriceSort);
  }

  onPageSizeChange(value: string): void {
    this.pageSize = Number(value);
    this.currentPage = 1;
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage -= 1;
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage += 1;
    }
  }

  private keepPageInRange(): void {
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages;
    }
  }

  private getDataFingerprint(): string {
    return this.data
      .map((row, index) => {
        const rowKey = row['id'] ?? JSON.stringify(row);
        return `${index}:${rowKey}`;
      })
      .join('|');
  }
}
