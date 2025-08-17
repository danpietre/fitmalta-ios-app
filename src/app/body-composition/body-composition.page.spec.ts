import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BodyCompositionPage } from './body-composition.page';

describe('BodyCompositionPage', () => {
  let component: BodyCompositionPage;
  let fixture: ComponentFixture<BodyCompositionPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(BodyCompositionPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
