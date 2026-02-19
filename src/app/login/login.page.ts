import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { IonicModule, AlertController } from '@ionic/angular';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ApiService } from '../services/api.service';
import { firstValueFrom } from 'rxjs';

interface ResetPasswordResult {
  success: boolean;
  tempPassword?: string;
  message?: string;
}

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    IonicModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatProgressSpinnerModule
  ]
})
export class LoginPage implements OnInit {
  loginForm: FormGroup;
  isLoading = false;
  hidePassword = true;
  loginError = '';
  isAnimating = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private api: ApiService,
    private alertCtrl: AlertController
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
  }

  ngOnInit() {
    // Vérifie si l'utilisateur est déjà connecté
    const user = localStorage.getItem('currentUser');
    if (user) {
      this.router.navigate(['/dashboard'], { replaceUrl: true });
      return;
    }
    
    // Animation de démarrage
    setTimeout(() => (this.isAnimating = true), 100);
  }

  get email() { return this.loginForm.get('email')!; }
  get password() { return this.loginForm.get('password')!; }

  async onLogin() {
    console.log('Email saisi:', this.loginForm.value.email);
    console.log('Mot de passe saisi:', this.loginForm.value.password);
    
    if (this.loginForm.invalid) {
      this.markFormGroupTouched(this.loginForm);
      return;
    }
    this.isLoading = true;
    this.loginError = '';

    try {
      await this.realLogin();
      this.router.navigate(['/admin'], { replaceUrl: true });
    } catch (error: any) {
      this.loginError = error.message || 'Email ou mot de passe incorrect';
    } finally {
      this.isLoading = false;
    }
  }

  /* ---------- MOT DE PASSE OUBLIÉ ---------- */
  async onForgotPassword() {
    const alert = await this.alertCtrl.create({
      header: 'Mot de passe oublié',
      message: 'Entrez votre email. Vous recevrez un lien de réinitialisation.',
      inputs: [{
        name: 'email',
        type: 'email',
        placeholder: 'votre@email.com'
      }],
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        {
          text: 'Envoyer',
          handler: async (data) => {
            if (!data.email) return;
            
            this.isLoading = true;
            try {
              const result = await firstValueFrom(
                this.api.forgotPassword(data.email)
              );
              
              const success = await this.alertCtrl.create({
                header: '✅ Email envoyé',
                message: 'Vérifiez votre boîte mail et cliquez sur le lien reçu.',
                buttons: ['OK']
              });
              await success.present();
              
            } catch (err: any) {
              this.loginError = err.error?.error || 'Erreur lors de l\'envoi';
            } finally {
              this.isLoading = false;
            }
          }
        }
      ]
    });
    await alert.present();
  }

  resetPassword(email: string) {
    this.isLoading = true;
    
    this.api.resetPassword(email).subscribe({
      next: async (result: ResetPasswordResult) => {
        if (result?.success) {
          const successAlert = await this.alertCtrl.create({
            header: 'Succès',
            message: `Nouveau mot de passe: ${result.tempPassword}`,
            buttons: ['OK']
          });
          await successAlert.present();
        } else {
          this.loginError = result?.message || 'Erreur';
        }
        this.isLoading = false;
      },
      error: (err) => {
        this.loginError = 'Erreur lors de la réinitialisation';
        this.isLoading = false;
      }
    });
  }

  requestAccount() {
    this.router.navigate(['/register']);
  }

  /* ---------- APPEL API RÉEL ---------- */
  // Dans la méthode realLogin() après succès
private realLogin(): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    this.api.login(this.loginForm.value.email, this.loginForm.value.password)
      .subscribe({
        next: (user: any) => {
          // Mettre le statut à actif
          if (user?.id) {
            this.api.updateUserStatus(user.id, 'active').subscribe();
          }
          localStorage.setItem('currentUser', JSON.stringify(user));
          resolve();
        },
        error: (err: any) => reject(err)
      });
  });
}

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key =>
      formGroup.get(key)?.markAsTouched()
    );
  }
}