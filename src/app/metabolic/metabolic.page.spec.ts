import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MetabolicPage } from './metabolic.page';

describe('MetabolicPage', () => {
  let component: MetabolicPage;
  let fixture: ComponentFixture<MetabolicPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(MetabolicPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
