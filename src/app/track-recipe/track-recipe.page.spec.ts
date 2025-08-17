import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrackRecipePage } from './track-recipe.page';

describe('TrackRecipePage', () => {
  let component: TrackRecipePage;
  let fixture: ComponentFixture<TrackRecipePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TrackRecipePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
