import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrackPlatePage } from './track-plate.page';

describe('TrackPlatePage', () => {
  let component: TrackPlatePage;
  let fixture: ComponentFixture<TrackPlatePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TrackPlatePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
