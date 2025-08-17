import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExerciseDiaryPage } from './exercise-diary.page';

describe('ExerciseDiaryPage', () => {
  let component: ExerciseDiaryPage;
  let fixture: ComponentFixture<ExerciseDiaryPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ExerciseDiaryPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
