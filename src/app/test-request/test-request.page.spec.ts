import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TestRequestPage } from './test-request.page';

describe('TestRequestPage', () => {
  let component: TestRequestPage;
  let fixture: ComponentFixture<TestRequestPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TestRequestPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
