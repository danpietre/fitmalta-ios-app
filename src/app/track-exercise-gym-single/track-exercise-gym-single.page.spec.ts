import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrackExerciseGymSinglePage } from './track-exercise-gym-single.page';

describe('TrackExerciseGymSinglePage', () => {
  let component: TrackExerciseGymSinglePage;
  let fixture: ComponentFixture<TrackExerciseGymSinglePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TrackExerciseGymSinglePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
