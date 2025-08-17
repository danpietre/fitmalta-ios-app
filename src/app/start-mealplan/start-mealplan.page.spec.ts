import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StartMealplanPage } from './start-mealplan.page';

describe('StartMealplanPage', () => {
  let component: StartMealplanPage;
  let fixture: ComponentFixture<StartMealplanPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(StartMealplanPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
