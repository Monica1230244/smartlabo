import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'technician';
  permissions: string[];
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private readonly MOCK_USERS: User[] = [
    {
      id: 'USR-001',
      name: 'Dr. Admin Laboratoire',
      email: 'admin@smartlab.fr',
      role: 'admin',
      permissions: ['all']
    },
    {
      id: 'USR-002',
      name: 'Ing. Marie Curie',
      email: 'marie.curie@smartlab.fr',
      role: 'technician',
      permissions: ['tests', 'results', 'reports']
    }
  ];

  login(email: string, password: string): Observable<User> {
    // Simulation d'authentification
    const user = this.MOCK_USERS.find(u => u.email === email);
    
    if (!user) {
      throw new Error('Utilisateur non trouvé');
    }

    return of(user).pipe(
      delay(1000), // Simuler le temps de réponse
      tap(user => this.currentUserSubject.next(user))
    );
  }

  logout(): Observable<boolean> {
    return of(true).pipe(
      delay(500),
      tap(() => this.currentUserSubject.next(null))
    );
  }

  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }

  hasPermission(permission: string): boolean {
    const user = this.currentUserSubject.value;
    if (!user) return false;
    
    if (user.role === 'admin') return true;
    return user.permissions.includes(permission);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  updateUserProfile(userData: Partial<User>): Observable<User> {
    const currentUser = this.currentUserSubject.value;
    if (!currentUser) {
      throw new Error('Aucun utilisateur connecté');
    }

    const updatedUser = { ...currentUser, ...userData };
    this.currentUserSubject.next(updatedUser);
    
    return of(updatedUser).pipe(delay(500));
  }
}