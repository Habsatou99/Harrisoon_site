import { TestBed } from '@angular/core/testing';

import { DirigeantService } from './dirigeant.service';

describe('DirigeantService', () => {
  let service: DirigeantService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DirigeantService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
