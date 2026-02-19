import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SampleManagementPage } from './sample-management.page';

describe('SampleManagementPage', () => {
  let component: SampleManagementPage;
  let fixture: ComponentFixture<SampleManagementPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SampleManagementPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
