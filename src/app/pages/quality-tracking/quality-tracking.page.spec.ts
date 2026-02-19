import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QualityTrackingPage } from './quality-tracking.page';

describe('QualityTrackingPage', () => {
  let component: QualityTrackingPage;
  let fixture: ComponentFixture<QualityTrackingPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(QualityTrackingPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
