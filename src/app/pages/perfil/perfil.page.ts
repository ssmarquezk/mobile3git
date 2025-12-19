import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    RouterModule
  ],
})
export class PerfilPage implements OnInit {

  usuario: any = null;
  isLoading = true;

  constructor(
    private usuarioService: UsuarioService,
    private router: Router,
    private toastController: ToastController
  ) { }

  ngOnInit() {
    this.cargarPerfil();
  }

  cargarPerfil() {
    this.isLoading = true;
    try {
      // Obtener información del usuario desde localStorage o desde el backend
      const currentUser = localStorage.getItem('currentUser');
      if (currentUser) {
        this.usuario = JSON.parse(currentUser);
      } else {
        // Opcional: obtener el perfil desde el backend si se tiene un ID de usuario
        // Por ejemplo, si se guarda el ID de usuario en localStorage después del login
        const userId = localStorage.getItem('userId');
        if (userId) {
          this.usuarioService.getUserById(Number(userId)).subscribe({
            next: (data) => {
              this.usuario = data;
              this.isLoading = false;
            },
            error: (err) => {
              console.error('Error al cargar perfil:', err);
              this.presentToast('Error al cargar el perfil', 'danger');
              this.isLoading = false;
            }
          });
        } else {
          this.presentToast('Usuario no autenticado', 'danger');
          this.router.navigate(['/login']);
          this.isLoading = false;
        }
      }
      this.isLoading = false;
    } catch (error) {
      console.error('Error al cargar perfil:', error);
      this.presentToast('Error al cargar el perfil', 'danger');
      this.isLoading = false;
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

  logout() {
    // Limpiar la información de autenticación
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userId');
    
    this.presentToast('Sesión cerrada', 'success');
    this.router.navigate(['/login']);
  }
}
