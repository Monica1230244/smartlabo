import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Notification {
  id: number;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  timestamp: Date;
  read: boolean;
  action?: string;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notifications = new BehaviorSubject<Notification[]>([]);
  notifications$ = this.notifications.asObservable();
  
  private unreadCount = new BehaviorSubject<number>(0);
  unreadCount$ = this.unreadCount.asObservable();

  constructor() {}

  addNotification(notification: any): void {
    const newNotif = {
      ...notification,
      id: Date.now(),
      timestamp: new Date()
    };
    
    const current = this.notifications.value;
    this.notifications.next([newNotif, ...current]);
    this.updateCount();
  }

  private updateCount(): void {
    const count = this.notifications.value.filter(n => !n.read).length;
    this.unreadCount.next(count);
  }

  markAsRead(id: number): void {
    const updated = this.notifications.value.map(n => 
      n.id === id ? {...n, read: true} : n
    );
    this.notifications.next(updated);
    this.updateCount();
  }

  clearAll(): void {
    this.notifications.next([]);
    this.unreadCount.next(0);
  }

  // METHODES SIMPLIFIEES
  notifyTestCompleted(testId: string): void {
    this.addNotification({
      title: 'Test termine',
      message: 'Test fini: ' + testId,
      type: 'success',
      read: false
    });
  }

  notifyQualityAlert(msg: string): void {
    this.addNotification({
      title: 'Alerte qualite',
      message: msg,
      type: 'warning',
      read: false
    });
  }

  notifyReportReady(reportId: string): void {
    this.addNotification({
      title: 'Rapport pret',
      message: 'Rapport: ' + reportId,
      type: 'info',
      read: false
    });
  }

  notifySystemMaintenance(): void {
    this.addNotification({
      title: 'Maintenance',
      message: 'Systeme en maintenance',
      type: 'info',
      read: false
    });
  }
}