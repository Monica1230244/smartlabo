import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IonicModule, AlertController } from '@ionic/angular';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ApiService } from '../services/api.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.page.html',
  styleUrls: ['./reset-password.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ]
})
export class ResetPasswordPage {
  token: string = '';
  newPassword: string = '';
  confirmPassword: string = '';
  hidePassword = true;
  isLoading = false;

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private router: Router,
    private alertCtrl: AlertController
  ) {
    this.token = this.route.snapshot.queryParams['token'];
  }

  async resetPassword() {
    if (!this.newPassword || this.newPassword !== this.confirmPassword) {
      const alert = await this.alertCtrl.create({
        header: 'Erreur',
        message: 'Les mots de passe ne correspondent pas',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    this.isLoading = true;
    try {
      await firstValueFrom(
        this.api.resetPasswordConfirm(this.token, this.newPassword)
      );
      
      const alert = await this.alertCtrl.create({
        header: '✅ Succès',
        message: 'Votre mot de passe a été modifié. Vous pouvez maintenant vous connecter.',
        buttons: [{
          text: 'OK',
          handler: () => this.router.navigate(['/login'])
        }]
      });
      await alert.present();
      
    } catch (err: any) {
      const alert = await this.alertCtrl.create({
        header: 'Erreur',
        message: err.error?.error || 'Lien invalide ou expiré',
        buttons: ['OK']
      });
      await alert.present();
    } finally {
      this.isLoading = false;
    }
  }
}