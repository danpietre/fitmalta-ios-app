import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChooseCoachPage } from './choose-coach.page';

describe('ChooseCoachPage', () => {
  let component: ChooseCoachPage;
  let fixture: ComponentFixture<ChooseCoachPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ChooseCoachPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
