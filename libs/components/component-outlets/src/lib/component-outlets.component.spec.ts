import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponentOutletsComponent } from './component-outlets.component';

describe('FeatureComponentOutletsComponent', () => {
  let component: ComponentOutletsComponent;
  let fixture: ComponentFixture<ComponentOutletsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentOutletsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ComponentOutletsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
