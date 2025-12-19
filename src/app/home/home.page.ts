import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, IonButtons } from '@ionic/angular/standalone';
import { Preferences } from '@capacitor/preferences';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, IonButtons, RouterModule, CommonModule],
})
export class HomePage {
  isAuthenticated = false;
  currentUser: any = null;

  constructor(private router: Router) {
    this.checkAuthStatus();
  }

  async checkAuthStatus() {
    const { value } = await Preferences.get({ key: 'currentUser' });
    if (value) {
      this.currentUser = JSON.parse(value);
      this.isAuthenticated = true;
    } else {
      this.isAuthenticated = false;
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  goToMiUsuario() {
    this.router.navigate(['/mi-usuario']);
  }

  logout() {
    this.router.navigate(['/login']);
  }
}
