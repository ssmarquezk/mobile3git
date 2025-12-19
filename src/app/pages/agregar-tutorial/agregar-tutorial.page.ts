import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { TutorialService } from '../../services/tutorial.service';
import { Preferences } from '@capacitor/preferences';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-agregar-tutorial',
  templateUrl: './agregar-tutorial.page.html',
  styleUrls: ['./agregar-tutorial.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AgregarTutorialPage implements OnInit {

  tutorial = {
    titulo: '',
    descripcion: '',
    urlImagen: '',
    cuerpo: '',
    usuarioId: 0,
    nombreUsuario: ''
  };

  constructor(
    private tutorialService: TutorialService,
    private router: Router,
    private toastController: ToastController
  ) { }

  async ngOnInit() {
    // Obtener la información del usuario desde Capacitor Preferences
    const { value } = await Preferences.get({ key: 'currentUser' });
    if (value) {
      const currentUser = JSON.parse(value);
      this.tutorial.usuarioId = currentUser.id;
      this.tutorial.nombreUsuario = `${currentUser.nombre} ${currentUser.apellido}`;
    }
  }

  async onSubmit() {
    if (!this.tutorial.titulo || !this.tutorial.descripcion || !this.tutorial.cuerpo) {
      const toast = await this.toastController.create({
        message: 'Por favor completa todos los campos obligatorios.',
        duration: 2000,
        color: 'warning'
      });
      toast.present();
      return;
    }

    try {
      await this.tutorialService.createTutorial(this.tutorial).toPromise();

      const toast = await this.toastController.create({
        message: 'Tutorial agregado exitosamente!',
        duration: 2000,
        color: 'success'
      });
      toast.present();

      // Reset form and navigate back
      this.tutorial = {
        titulo: '',
        descripcion: '',
        urlImagen: '',
        cuerpo: '',
        usuarioId: 0,
        nombreUsuario: ''
      };

      this.router.navigate(['/tutoriales']);
    } catch (error) {
      console.error('Error al crear el tutorial:', error);

      const toast = await this.toastController.create({
        message: 'Error al agregar el tutorial. Inténtalo nuevamente.',
        duration: 2000,
        color: 'danger'
      });
      toast.present();
    }
  }


  onCancel() {
    this.router.navigate(['/tutoriales']);
  }
}
