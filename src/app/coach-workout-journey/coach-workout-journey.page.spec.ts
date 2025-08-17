import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CoachWorkoutJourneyPage } from './coach-workout-journey.page';

describe('CoachWorkoutJourneyPage', () => {
  let component: CoachWorkoutJourneyPage;
  let fixture: ComponentFixture<CoachWorkoutJourneyPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(CoachWorkoutJourneyPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
