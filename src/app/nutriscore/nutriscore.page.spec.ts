import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NutriscorePage } from './nutriscore.page';

describe('NutriscorePage', () => {
  let component: NutriscorePage;
  let fixture: ComponentFixture<NutriscorePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(NutriscorePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
