import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExercisePlansPage } from './exercise-plans.page';

describe('ExercisePlansPage', () => {
  let component: ExercisePlansPage;
  let fixture: ComponentFixture<ExercisePlansPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ExercisePlansPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
