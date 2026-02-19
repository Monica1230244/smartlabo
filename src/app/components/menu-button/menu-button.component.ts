import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu-button',
  templateUrl: './menu-button.component.html',
  styleUrls: ['./menu-button.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class MenuButtonComponent {
  
  toggleMenu() {
    const menu = document.querySelector('ion-menu');
    if (menu) {
      menu.open();
    }
  }
}