import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreateIngredientPage } from './create-ingredient.page';

describe('CreateIngredientPage', () => {
  let component: CreateIngredientPage;
  let fixture: ComponentFixture<CreateIngredientPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(CreateIngredientPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
