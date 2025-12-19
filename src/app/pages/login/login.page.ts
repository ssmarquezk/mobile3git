import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Preferences } from '@capacitor/preferences';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    FormsModule
  ],
})
export class LoginPage {

  credentials = {
    email: '',
    password: ''
  };

  constructor(
    private router: Router,
    private toastController: ToastController
  ) { }

  async login() {
    if (!this.credentials.email) {
      this.presentToast('Por favor, ingresa tu email', 'danger');
      return;
    }

    // Obtener todos los usuarios y buscar el email
    try {
      const response = await fetch('https://graceful-ericka-organizacion1-6f5b03ef.koyeb.app/api/usuarios');

      if (!response.ok) {
        this.presentToast('Error al conectar con el servidor', 'danger');
        return;
      }

      const usuarios = await response.json();

      // Buscar si el email existe en la lista de usuarios
      if (Array.isArray(usuarios)) {
        const usuarioEncontrado = usuarios.find((usuario: any) =>
          usuario.email && usuario.email.toLowerCase() === this.credentials.email.toLowerCase()
        );

        if (usuarioEncontrado) {
          // Email encontrado, guardar la información del usuario y redirigir a home
          await Preferences.set({
            key: 'currentUser',
            value: JSON.stringify(usuarioEncontrado)
          });
          this.router.navigate(['/home']);
        } else {
          // Email no encontrado, mostrar mensaje temporal
          this.presentToast('Usuario no encontrado', 'danger');
        }
      } else {
        // La respuesta no es un array
        this.presentToast('Error en la respuesta del servidor', 'danger');
      }
    } catch (error) {
      console.error('Error al verificar el usuario:', error);
      this.presentToast('Error al conectar con el servidor', 'danger');
    }
  }

  async presentToast(message: string, color: string = 'primary') {
    const toast = await this.toastController.create({
      message: message,
      duration: 2000,
      color: color,
      position: 'top'
    });
    toast.present();
  }

}
