import { TestBed } from '@angular/core/testing';

import { NotificationService } from './notification';

describe('NotificationService', () => { // ✅ Nom corrigé
  let service: NotificationService; // ✅ Type corrigé

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NotificationService); // ✅ Injection corrigée
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
