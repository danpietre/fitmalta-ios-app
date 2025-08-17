import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MealplanDetailsPage } from './mealplan-details.page';

describe('MealplanDetailsPage', () => {
  let component: MealplanDetailsPage;
  let fixture: ComponentFixture<MealplanDetailsPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(MealplanDetailsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
