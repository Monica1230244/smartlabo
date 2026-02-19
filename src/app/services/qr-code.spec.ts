import { TestBed } from '@angular/core/testing';

import { QrCodeService } from './qr-code';

describe('QrCode', () => {
  let service: QrCodeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(QrCodeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
