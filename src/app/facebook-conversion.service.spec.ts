import { TestBed } from '@angular/core/testing';

import { FacebookConversionService } from './facebook-conversion.service';

describe('FacebookConversionService', () => {
  let service: FacebookConversionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FacebookConversionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
