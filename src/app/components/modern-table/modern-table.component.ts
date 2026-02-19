import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

export interface TableColumn {
  key: string;
  label: string;
  type: 'text' | 'number' | 'date' | 'badge' | 'actions' | 'checkbox';
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
  format?: (value: any, row: any) => string;
  badgeColors?: { [key: string]: string };
}

export interface TableAction {
  label: string;
  icon: string;
  action: (row: any) => void;
  disabled?: (row: any) => boolean;
  color?: string;
}

export interface TableConfig {
  columns: TableColumn[];
  actions?: TableAction[];
  selectable?: boolean;
  paginated?: boolean;
  pageSize?: number;
  pageSizeOptions?: number[];
  sortable?: boolean;
  searchable?: boolean;
  loading?: boolean;
  emptyMessage?: string;
}

@Component({
  selector: 'app-modern-table',
  templateUrl: './modern-table.component.html',
  styleUrls: ['./modern-table.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatCheckboxModule,
    MatProgressSpinnerModule
  ]
})
export class ModernTableComponent implements OnChanges {
  @Input() config!: TableConfig;
  @Input() data: any[] = [];
  @Input() totalItems: number = 0;
  
  @Output() rowSelect = new EventEmitter<any[]>();
  @Output() sortChange = new EventEmitter<Sort>();
  @Output() pageChange = new EventEmitter<PageEvent>();
  @Output() actionClick = new EventEmitter<{ action: string; row: any }>();

  displayedColumns: string[] = [];
  dataSource: any[] = [];
  selectedRows: Set<any> = new Set();
  currentPage: number = 0;
  pageSize: number = 10;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['data']) {
      this.dataSource = [...this.data];
      this.updateDisplayedColumns();
    }
    if (changes['config']) {
      this.updateDisplayedColumns();
      this.pageSize = this.config.pageSize || 10;
    }
  }

  private updateDisplayedColumns() {
    this.displayedColumns = this.config.columns.map(col => col.key);
    if (this.config.selectable) {
      this.displayedColumns.unshift('select');
    }
    if (this.config.actions && this.config.actions.length > 0) {
      this.displayedColumns.push('actions');
    }
  }

  isAllSelected(): boolean {
    return this.selectedRows.size === this.dataSource.length;
  }

  isSomeSelected(): boolean {
    return this.selectedRows.size > 0 && !this.isAllSelected();
  }

  toggleAllRows() {
    if (this.isAllSelected()) {
      this.selectedRows.clear();
    } else {
      this.selectedRows = new Set(this.dataSource);
    }
    this.emitSelectedRows();
  }

  toggleRow(row: any) {
    if (this.selectedRows.has(row)) {
      this.selectedRows.delete(row);
    } else {
      this.selectedRows.add(row);
    }
    this.emitSelectedRows();
  }

  private emitSelectedRows() {
    this.rowSelect.emit(Array.from(this.selectedRows));
  }

  onSortChange(sort: Sort) {
    this.sortChange.emit(sort);
  }

  onPageChange(event: PageEvent) {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.pageChange.emit(event);
  }

  onActionClick(action: string, row: any) {
    this.actionClick.emit({ action, row });
  }

  getColumnValue(column: TableColumn, row: any): string {
    const value = row[column.key];
    if (column.format) {
      return column.format(value, row);
    }
    return value;
  }

  getBadgeColor(column: TableColumn, value: any): string {
    if (column.badgeColors && column.badgeColors[value]) {
      return column.badgeColors[value];
    }
    return 'primary';
  }

  isActionDisabled(action: TableAction, row: any): boolean {
    return action.disabled ? action.disabled(row) : false;
  }
}