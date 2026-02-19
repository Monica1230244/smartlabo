import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should login with demo credentials', async () => {
    const result = await service.login('admin@smartlab.com', 'admin123');
    expect(result.success).toBe(true);
    expect(result.user).toBeDefined();
  });

  it('should reject invalid credentials', async () => {
    const result = await service.login('invalid@email.com', 'wrongpass');
    expect(result.success).toBe(false);
  });
});