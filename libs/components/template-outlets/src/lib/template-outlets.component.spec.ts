import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TemplateOutletsComponent } from './template-outlets.component';

describe('FeatureTemplateOutletsComponent', () => {
  let component: TemplateOutletsComponent;
  let fixture: ComponentFixture<TemplateOutletsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplateOutletsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TemplateOutletsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
