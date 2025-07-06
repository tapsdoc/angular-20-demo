import { TemplateRef } from '@angular/core';

export interface TableColumnDef {
  key: string;
  header: string;
  template: TemplateRef<unknown>;
}
