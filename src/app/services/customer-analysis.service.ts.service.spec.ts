import { TestBed } from '@angular/core/testing';

import { CustomerAnalysisService } from './customer-analysis.service.ts.service';
describe('CustomerAnalysisServiceTsService', () => {
  let service: CustomerAnalysisService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CustomerAnalysisService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
