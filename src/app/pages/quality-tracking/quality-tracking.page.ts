import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-quality-tracking',
  templateUrl: './quality-tracking.page.html',
  styleUrls: ['./quality-tracking.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class QualityTrackingPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
