import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormField, MatInput, MatPrefix } from '@angular/material/input';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-view-container-ref',
  imports: [CommonModule, MatFormField, MatIcon, MatInput, MatPrefix, MatFormField],
  templateUrl: './view-container-ref.component.html',
  styleUrl: './view-container-ref.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ViewContainerRefComponent {}
