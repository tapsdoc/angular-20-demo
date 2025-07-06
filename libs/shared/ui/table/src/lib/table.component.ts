import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  output,
  viewChild,
} from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { TableColumnDef } from './table.types';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { NgTemplateOutlet } from '@angular/common';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-table',
  imports: [MatProgressSpinner, MatTableModule, MatPaginator, NgTemplateOutlet],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableComponent<T> implements AfterViewInit {
  loading = input<boolean>(false);
  pagination = input<boolean>(true);
  caption = input<string>('Table');
  dataSource = input.required<MatTableDataSource<T>>();
  columnDefs = input.required<TableColumnDef[]>();
  paginationTotal = input<number>(0);
  page = output<PageEvent>();
  displayedColumns = computed(() => this.columnDefs().map(def => def.key));

  paginator = viewChild(MatPaginator);

  constructor() {
    effect(() => {
      const tableDatasource = this.dataSource();
      const paginator = this.paginator();
      if (tableDatasource && paginator && this.pagination()) {
        tableDatasource.paginator = paginator;
      }
    });
  }

  ngAfterViewInit() {
    if (this.pagination()) {
      this.dataSource().paginator = this.paginator() as MatPaginator;
    }
  }
}
