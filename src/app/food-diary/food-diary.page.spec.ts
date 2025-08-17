import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FoodDiaryPage } from './food-diary.page';

describe('FoodDiaryPage', () => {
  let component: FoodDiaryPage;
  let fixture: ComponentFixture<FoodDiaryPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(FoodDiaryPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
