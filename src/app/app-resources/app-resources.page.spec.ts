import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppResourcesPage } from './app-resources.page';

describe('AppResourcesPage', () => {
  let component: AppResourcesPage;
  let fixture: ComponentFixture<AppResourcesPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(AppResourcesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
