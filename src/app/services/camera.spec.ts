import { TestBed } from '@angular/core/testing';
import { CameraService } from './camera.service'; // ✅ Corrigé ici

describe('CameraService', () => { // ✅ Nom corrigé
  let service: CameraService; // ✅ Type corrigé

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CameraService); // ✅ Injection corrigée
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});