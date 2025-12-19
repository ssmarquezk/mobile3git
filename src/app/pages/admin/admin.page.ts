import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController, AlertController } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { TutorialService } from '../../services/tutorial.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.page.html',
  styleUrls: ['./admin.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    RouterModule
  ],
})
export class AdminPage implements OnInit {
  tutoriales: any[] = [];
  isLoading = true;
  error: string | null = null;

  constructor(
    private tutorialService: TutorialService,
    private router: Router,
    private toastController: ToastController,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.cargarTutoriales();
  }

  cargarTutoriales() {
    this.isLoading = true;
    this.tutorialService.getTutoriales().subscribe({
      next: (data) => {
        this.tutoriales = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar los tutoriales: ' + err.message;
        this.isLoading = false;
        console.error('Error al cargar los tutoriales:', err);
      }
    });
  }

  async eliminarTutorial(id: number) {
    const alert = await this.alertController.create({
      header: 'Confirmar eliminación',
      message: '¿Estás seguro de que deseas eliminar este tutorial? Esta acción no se puede deshacer.',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          handler: () => {
            this.eliminarTutorialConfirmado(id);
          }
        }
      ]
    });

    await alert.present();
  }

  private async eliminarTutorialConfirmado(id: number) {
    try {
      const response = await this.tutorialService.deleteTutorial(id).toPromise();

      // Actualizar la lista eliminando el tutorial eliminado
      this.tutoriales = this.tutoriales.filter(tutorial => tutorial.id !== id);

      const toast = await this.toastController.create({
        message: 'Tutorial eliminado exitosamente!',
        duration: 2000,
        color: 'success'
      });
      toast.present();
    } catch (error: any) {
      console.error('Error al eliminar el tutorial:', error);

      let errorMessage = 'Error al eliminar el tutorial. Inténtalo nuevamente.';

      // Verificar si es un error 404
      if (error.status === 404) {
        // Con la nueva configuración de seguridad, un 404 indica que el tutorial no existe
        errorMessage = 'El tutorial no existe o ya ha sido eliminado previamente.';
      } else if (error.status === 0) {
        errorMessage = 'No se pudo conectar con el servidor. Verifica tu conexión.';
      } else if (error.message) {
        errorMessage = `Error: ${error.message}`;
      }

      const toast = await this.toastController.create({
        message: errorMessage,
        duration: 3000,
        color: 'danger'
      });
      toast.present();
    }
  }

  verDetalle(tutorial: any) {
    this.router.navigate(['/tutorial-detalle', tutorial.id]);
  }
}
