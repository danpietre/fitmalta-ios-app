import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrackExerciseActivityPage } from './track-exercise-activity.page';

describe('TrackExerciseActivityPage', () => {
  let component: TrackExerciseActivityPage;
  let fixture: ComponentFixture<TrackExerciseActivityPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TrackExerciseActivityPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
