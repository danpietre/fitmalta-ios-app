import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrackExerciseGymPage } from './track-exercise-gym.page';

describe('TrackExerciseGymPage', () => {
  let component: TrackExerciseGymPage;
  let fixture: ComponentFixture<TrackExerciseGymPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TrackExerciseGymPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
