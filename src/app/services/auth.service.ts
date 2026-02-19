import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  status: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
 private apiUrl = 'http://192.168.0.103:3000/api';
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  async login(email: string, password: string): Promise<{success: boolean, user?: User, message: string}> {
    try {
       const url = this.apiUrl + '/login';
       const body = JSON.stringify({ email, password });
  
         alert('URL: ' + url);  // DEBUG
         alert('Body: ' + body);  
      
      const response = await fetch(url, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json'  // ✅ Header correct
        },
       body: body  // ✅ JSON.stringify obligatoire
      });
      
      if (!response.ok) {
        const error = await response.json();
        return { success: false, message: error.error || 'Erreur serveur' };
      }
      
      const user = await response.json();
      this.currentUserSubject.next(user);
      localStorage.setItem('currentUser', JSON.stringify(user));
      
      return { success: true, user, message: 'Connexion réussie' };
      
    } catch (err) {
      console.error('Erreur:', err);
      return { success: false, message: 'Impossible de contacter le serveur' };
    }
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }
}
