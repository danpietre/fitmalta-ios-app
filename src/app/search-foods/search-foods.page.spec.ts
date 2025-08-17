import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchFoodsPage } from './search-foods.page';

describe('SearchFoodsPage', () => {
  let component: SearchFoodsPage;
  let fixture: ComponentFixture<SearchFoodsPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(SearchFoodsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
