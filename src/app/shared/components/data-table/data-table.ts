import { Component, EventEmitter, Input, Output } from '@angular/core';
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
export class DataTable {
  @Input() columns: TableColumn[] = [];
  @Input() data: Record<string, unknown>[] = [];
  @Input() actions: TableAction[] = [];
  @Input() loading = false;
  @Input() loadingMessage = 'Loading data';
  @Input() emptyTitle = 'No records found';
  @Input() emptyMessage = '';
  @Input() enablePriceSorting = false;
  @Input() priceSort: PriceSort = 'default';

  @Output() actionClicked = new EventEmitter<TableActionEvent>();
  @Output() priceSortChange = new EventEmitter<PriceSort>();

  getCellValue(row: Record<string, unknown>, key: string): string {
    const value = row[key];
    return value === null || value === undefined ? '' : String(value);
  }

  onPriceSortChange(value: string): void {
    this.priceSortChange.emit(value as PriceSort);
  }
}
