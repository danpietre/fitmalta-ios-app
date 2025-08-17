import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AiCoachIntroPage } from './ai-coach-intro.page';

describe('AiCoachIntroPage', () => {
  let component: AiCoachIntroPage;
  let fixture: ComponentFixture<AiCoachIntroPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(AiCoachIntroPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
