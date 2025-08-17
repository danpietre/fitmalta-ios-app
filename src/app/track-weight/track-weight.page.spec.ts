import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrackWeightPage } from './track-weight.page';

describe('TrackWeightPage', () => {
  let component: TrackWeightPage;
  let fixture: ComponentFixture<TrackWeightPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TrackWeightPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
