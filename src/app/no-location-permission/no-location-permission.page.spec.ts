import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoLocationPermissionPage } from './no-location-permission.page';

describe('NoLocationPermissionPage', () => {
  let component: NoLocationPermissionPage;
  let fixture: ComponentFixture<NoLocationPermissionPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(NoLocationPermissionPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
