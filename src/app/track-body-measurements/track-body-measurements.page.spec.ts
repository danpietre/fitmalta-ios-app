import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrackBodyMeasurementsPage } from './track-body-measurements.page';

describe('TrackBodyMeasurementsPage', () => {
  let component: TrackBodyMeasurementsPage;
  let fixture: ComponentFixture<TrackBodyMeasurementsPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TrackBodyMeasurementsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
