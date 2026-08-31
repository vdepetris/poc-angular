import { TestBed } from '@angular/core/testing';
import { Georef } from './georef';

describe('Georef', () => {
  let service: Georef;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Georef);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
