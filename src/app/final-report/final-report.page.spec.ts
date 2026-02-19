import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FinalReportPage } from './final-report.page';

describe('FinalReportPage', () => {
  let component: FinalReportPage;
  let fixture: ComponentFixture<FinalReportPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(FinalReportPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
