import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrackIngredientPage } from './track-ingredient.page';

describe('TrackIngredientPage', () => {
  let component: TrackIngredientPage;
  let fixture: ComponentFixture<TrackIngredientPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TrackIngredientPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
