import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'app-rating',
  imports: [],
  template: `
    <div
      #ratingContainer
      class="rating-container"
      [attr.readonly]="readonly()"
      [attr.aria-label]="'Rating: ' + value() + ' out of ' + maxStars() + ' stars'"
      role="img"
    ></div>
  `,
  styleUrl: './rating.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RatingComponent implements AfterViewInit {
  /** The current rating value */
  value = input<number>(0);

  /** The maximum number of stars */
  maxStars = input<number>(5);

  /** Whether the rating is read-only */
  readonly = input<boolean>(true);

  /** Event emitted when the rating changes */
  ratingChange = output<number>();

  /** Reference to the rating container element */
  ratingContainer = viewChild.required<ElementRef<HTMLDivElement>>('ratingContainer');

  /** Array to hold star elements */
  stars = signal<number[]>([]);

  ngAfterViewInit(): void {
    this.initializeStars();
  }

  /**
   * Initializes the star elements based on the current value and maxStars
   */
  private initializeStars(): void {
    this.stars.set(Array.from({ length: this.maxStars() }, (_, i) => i + 1));
    this.renderStars();
  }

  /**
   * Renders the star elements in the container
   */
  private renderStars(): void {
    const container = this.ratingContainer().nativeElement;
    container.innerHTML = '';

    const starsContainer = document.createElement('div');
    starsContainer.className = 'rating-stars';

    const filledColorVar = getComputedStyle(document.documentElement).getPropertyValue(
      '--rating-filled-color',
    );
    const emptyColorVar = getComputedStyle(document.documentElement).getPropertyValue(
      '--rating-empty-color',
    );
    const filledColor = filledColorVar ? filledColorVar.trim() : '#ffc107';
    const emptyColor = emptyColorVar ? emptyColorVar.trim() : '#e0e0e0';

    this.stars().forEach(starValue => {
      const star = document.createElement('span');
      star.className = this.getStarClass(starValue);
      star.textContent = '★'; // Use textContent instead of innerHTML for better security

      // Apply appropriate styling based on the star class
      if (star.className === 'star-filled') {
        star.style.color = filledColor;
      } else if (star.className === 'star-partial') {
        // For partial stars, use a linear gradient to show the exact fill percentage
        const fillPercentage = this.getPartialFillPercentage(starValue);
        star.style.background = `linear-gradient(to right, ${filledColor} ${fillPercentage}%, ${emptyColor} ${fillPercentage}%)`;
        star.style.webkitBackgroundClip = 'text';
        star.style.backgroundClip = 'text';
        star.style.color = 'transparent';
      } else {
        star.style.color = emptyColor;
      }

      if (!this.readonly()) {
        star.addEventListener('click', () => this.handleStarClick(starValue));
      }

      starsContainer.appendChild(star);
    });

    container.appendChild(starsContainer);
  }

  /**
   * Gets the CSS class for a star based on its value
   */
  private getStarClass(starValue: number): string {
    const currentValue = this.value();
    // Ensure currentValue is a valid number
    if (isNaN(currentValue) || currentValue === null) {
      return 'star-empty';
    }

    if (starValue <= currentValue) {
      return 'star-filled';
    } else if (starValue - 1 < currentValue) {
      // For partial stars, we'll use a special class
      return 'star-partial';
    } else {
      return 'star-empty';
    }
  }

  /**
   * Gets the fill percentage for a partially filled star
   */
  private getPartialFillPercentage(starValue: number): number {
    const currentValue = this.value();
    if (starValue <= currentValue || isNaN(currentValue) || currentValue === null) {
      return 100; // Fully filled
    } else if (starValue - 1 < currentValue) {
      // Calculate the exact percentage based on the decimal part
      return Math.round((currentValue - Math.floor(currentValue)) * 100);
    } else {
      return 0; // Empty
    }
  }

  /**
   * Handles click events on stars when the rating is not read-only
   */
  private handleStarClick(value: number): void {
    this.ratingChange.emit(value);
  }
}
