import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  imports: [RouterModule, CommonModule],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'angular-19';

  // Using signals for reactive state management
  isActive = signal(true);
  isPrimary = signal(true);

  // Signals for deferred loading examples
  showOnInteraction = signal(false);
  showOnHover = signal(false);
  showOnTimer = signal(false);

  // Property for ngClass binding example
  classObject = {
    'bg-blue-500': true,
    'text-white': true,
    'rounded-lg': true,
    'p-4': true,
    'shadow-md': true,
    'hover:bg-blue-600': true,
  };

  // Property for style-binding example
  styleObject = {
    'background-color': '#4F46E5',
    color: 'white',
    padding: '1rem',
    'border-radius': '0.5rem',
  };

  toggleActive() {
    this.isActive.update(current => !current);
  }

  toggleOnInteraction() {
    this.showOnInteraction.update(current => !current);
  }

  // Simulate a heavy component loading with a delay
  simulateHeavyComponentLoading() {
    // In a real app, this would be a complex component that takes time to load
    console.log('Loading heavy component...');
  }
}
