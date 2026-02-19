import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environnment } from '../../environments/environnment';

@Injectable({ providedIn: 'root' })
export class ApiService {
 // URL directe le temps que l’environnement soit réparé
  private url = environnment.apiUrl;

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.url}/login`, { email, password });
  }

   resetPassword(email: string): Observable<any> {
    return this.http.post(`${this.url}/reset-password`, { email });
  }

  // ✅ AJOUTÉ : Mot de passe oublié
  forgotPassword(email: string): Observable<any> {
    return this.http.post(`${this.url}/forgot-password`, { email });
  }

  // ✅ AJOUTÉ : Confirmer réinitialisation
  resetPasswordConfirm(token: string, newPassword: string): Observable<any> {
    return this.http.post(`${this.url}/reset-password-confirm`, { token, newPassword });
  }

  // Ajouter dans ApiService
updateUserStatus(userId: string, status: string): Observable<any> {
  return this.http.put(`${this.url}/users/${userId}/status`, { status });
}
  
  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.url}/users`);
  }
  createUser(user: any): Observable<any> {
    return this.http.post<any>(`${this.url}/users`, user);
  }
  getClients(): Observable<any[]> {
    return this.http.get<any[]>(`${this.url}/clients`);
  }
  createClient(client: any): Observable<any> {
    return this.http.post<any>(`${this.url}/clients`, client);
  }
  getTestRequests(): Observable<any[]> {
    return this.http.get<any[]>(`${this.url}/test-requests`);
  }
  createTestRequest(request: any): Observable<any> {
    return this.http.post<any>(`${this.url}/test-requests`, request);
  }
  getTests(): Observable<any[]> {
    return this.http.get<any[]>(`${this.url}/tests`);
  }
  createTestResult(result: any): Observable<any> {
    return this.http.post<any>(`${this.url}/test-results`, result);
  }
  createReport(report: any): Observable<any> {
    return this.http.post<any>(`${this.url}/reports`, report);
  }
  getStatistics(): Observable<any> {
    return this.http.get<any>(`${this.url}/statistics`);
  }
  
}