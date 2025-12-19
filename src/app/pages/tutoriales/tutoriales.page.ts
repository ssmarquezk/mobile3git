import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import {
  IonCard,
  IonImg,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon,
  IonSpinner,
  IonList,
} from '@ionic/angular/standalone';
import { TutorialService } from '../../services/tutorial.service';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tutoriales',
  templateUrl: './tutoriales.page.html',
  styleUrls: ['./tutoriales.page.scss'],
  standalone: true,
  imports: [
    IonCard,
    IonImg,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonSpinner,
    IonList,
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButtons,
    IonButton,
    IonIcon,
    RouterModule,
  ]
})
export class TutorialesPage implements OnInit {

  tutoriales: any[] = [];  // Array para almacenar los datos de tutoriales
  isLoading = true;        // Estado de carga
  error: string | null = null;  // Para manejar errores

  constructor(private tutorialService: TutorialService, private router: Router) { }  // Inyectar el servicio y el router

  ngOnInit() {
    this.cargarTutoriales();  // Cargar los tutoriales cuando se inicialice el componente
  }

  cargarTutoriales() {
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

  irADetalles(tutorial: any) {
    this.router.navigate(['/tutorial-detalle', tutorial.id]);
  }
  
}