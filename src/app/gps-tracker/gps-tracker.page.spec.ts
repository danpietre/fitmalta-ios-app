import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GpsTrackerPage } from './gps-tracker.page';

describe('GpsTrackerPage', () => {
  let component: GpsTrackerPage;
  let fixture: ComponentFixture<GpsTrackerPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(GpsTrackerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
