import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KetoPage } from './keto.page';

describe('KetoPage', () => {
  let component: KetoPage;
  let fixture: ComponentFixture<KetoPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(KetoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
