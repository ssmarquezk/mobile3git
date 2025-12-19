import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, LoadingController, ToastController } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { TutorialService } from '../../services/tutorial.service';
import { Preferences } from '@capacitor/preferences';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-mi-usuario',
  templateUrl: './mi-usuario.page.html',
  styleUrls: ['./mi-usuario.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    RouterModule
  ],
})
export class MiUsuarioPage implements OnInit {

  currentUser: any = null;
  tutorialesUsuario: any[] = [];
  isLoading = true;
  userPhoto: string | null = null;

  constructor(
    private tutorialService: TutorialService,
    private loadingController: LoadingController,
    private toastController: ToastController
  ) { }

  ngOnInit() {
    this.cargarDatosUsuario();
  }

  async cargarDatosUsuario() {
    this.isLoading = true;

    // Obtener la información del usuario desde Capacitor Preferences
    const { value } = await Preferences.get({ key: 'currentUser' });
    if (value) {
      this.currentUser = JSON.parse(value);

      // Cargar la foto del usuario
      await this.cargarFotoUsuario();

      // Cargar los tutoriales del usuario
      await this.cargarTutorialesUsuario();
    } else {
      console.error('No hay usuario autenticado');
      this.isLoading = false;
    }
  }

  async cargarFotoUsuario() {
    if (this.currentUser) {
      // Buscar la foto en Capacitor Preferences usando el ID del usuario como clave
      const { value } = await Preferences.get({ key: `userPhoto_${this.currentUser.id}` });
      if (value) {
        this.userPhoto = value;
      } else {
        this.userPhoto = null;
      }
    }
  }

  async cargarTutorialesUsuario() {
    const loading = await this.loadingController.create({
      message: 'Cargando tutoriales...',
    });
    await loading.present();

    try {
      // Obtener todos los tutoriales
      const tutoriales = await this.tutorialService.getTutoriales().toPromise();

      // Filtrar los tutoriales que pertenecen al usuario actual
      if (tutoriales) {
        this.tutorialesUsuario = tutoriales.filter((tutorial: any) =>
          (tutorial.usuario && tutorial.usuario.id === this.currentUser.id) ||
          (tutorial.usuarioId && tutorial.usuarioId === this.currentUser.id)
        );
      } else {
        this.tutorialesUsuario = [];
      }
    } catch (error) {
      console.error('Error al cargar los tutoriales:', error);
    } finally {
      this.isLoading = false;
      await loading.dismiss();
    }
  }

  async tomarFotoUsuario() {
    if (!this.currentUser) {
      const toast = await this.toastController.create({
        message: 'No hay usuario autenticado',
        duration: 2000,
        color: 'danger'
      });
      toast.present();
      return;
    }

    try {
      const image = await Camera.getPhoto({
        quality: 50,
        allowEditing: false,
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera
      });

      if (image.webPath) {
        this.userPhoto = image.webPath;

        // Guardar la foto en Capacitor Preferences usando el ID del usuario como clave
        await Preferences.set({
          key: `userPhoto_${this.currentUser.id}`,
          value: image.webPath
        });

        const toast = await this.toastController.create({
          message: 'Foto guardada exitosamente',
          duration: 2000,
          color: 'success'
        });
        toast.present();
      }
    } catch (error) {
      console.error('Error al tomar la foto:', error);
      const toast = await this.toastController.create({
        message: 'Error al tomar la foto',
        duration: 2000,
        color: 'danger'
      });
      toast.present();
    }
  }
}
