import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController, LoadingController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    RouterModule
  ],
})
export class RegisterPage implements OnInit {

  user = {
    nombre: '',
    apellido: '',
    email: '',
    password: ''
  };

  constructor(
    private usuarioService: UsuarioService,
    private router: Router,
    private toastController: ToastController,
    private loadingController: LoadingController
  ) { }

  ngOnInit() {
  }

  async register() {
    if (!this.user.nombre || !this.user.apellido || !this.user.email || !this.user.password) {
      this.presentToast('Por favor, completa todos los campos', 'danger');
      return;
    }

    const loading = await this.loadingController.create({
      message: 'Registrando...',
    });
    await loading.present();

    try {
      const response = await this.usuarioService.register(this.user).toPromise();
      
      await loading.dismiss();
      this.presentToast('Registro exitoso', 'success');
      this.router.navigate(['/login']); // Redirigir al login después del registro
    } catch (error: any) {
      await loading.dismiss();
      console.error('Error en registro:', error);
      
      let errorMessage = 'Error al registrar. Inténtalo nuevamente.';
      if (error.status === 400) {
        errorMessage = 'Datos inválidos o incompletos';
      } else if (error.status === 409) {
        errorMessage = 'Ya existe un usuario con este email';
      } else if (error.status === 0) {
        errorMessage = 'No se pudo conectar con el servidor';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      this.presentToast(errorMessage, 'danger');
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
