import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExercisePlanPage } from './exercise-plan.page';

describe('ExercisePlanPage', () => {
  let component: ExercisePlanPage;
  let fixture: ComponentFixture<ExercisePlanPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ExercisePlanPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
