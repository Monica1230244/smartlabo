import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-logout-button',
  templateUrl: './logout-button.component.html',
  styleUrls: ['./logout-button.component.scss'],
  standalone: true,
  imports: [IonicModule ]
})
export class LogoutButtonComponent {
  constructor(
    private router: Router,
    private alertCtrl: AlertController
  ) {}

  async confirmLogout() {
    const alert = await this.alertCtrl.create({
      header: 'Déconnexion',
      message: 'Votre compte sera désactivé temporairement. Vous pourrez vous reconnecter à tout moment.',
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        { text: 'Déconnecter', handler: () => this.logout() }
      ]
    });

    await alert.present();
  }

  async logout() {
    const user = localStorage.getItem('currentUser');
    if (!user) return;

    const userData = JSON.parse(user);
    
    try {
      // Désactive le compte via API
      await fetch('http://192.168.0.103:3000/api/deactivate-account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: userData.email })
      });
      
      // Supprime les données locales
      localStorage.removeItem('currentUser');
      localStorage.removeItem('user');
      
      // Redirige vers la connexion
      this.router.navigate(['/login'], { replaceUrl: true });
      
    } catch (error) {
      console.error('Erreur déconnexion:', error);
      // Continue quand même
      localStorage.removeItem('currentUser');
      this.router.navigate(['/login'], { replaceUrl: true });
    }
  }
  
}