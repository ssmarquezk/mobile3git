import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonImg,
} from '@ionic/angular/standalone';
import { ActivatedRoute } from '@angular/router';
import { TutorialService } from '../../services/tutorial.service';

@Component({
  selector: 'app-tutorial-detalle',
  templateUrl: './tutorial-detalle.page.html',
  styleUrls: ['./tutorial-detalle.page.scss'],
  standalone: true,
  imports: [
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonImg,
    CommonModule, 
    FormsModule
  ]
})
export class TutorialDetallePage implements OnInit {
  tutorial: any;
  isLoading = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private tutorialService: TutorialService
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.cargarDetalleTutorial(id);
    }
  }

  cargarDetalleTutorial(id: string) {
    this.tutorialService.getTutoriales().subscribe({
      next: (data) => {
        // Buscar el tutorial específico en la lista
        this.tutorial = data.find((t: any) => t.id?.toString() === id);
        this.isLoading = false;
        if (!this.tutorial) {
          this.error = 'Tutorial no encontrado';
        }
      },
      error: (err) => {
        this.error = 'Error al cargar el tutorial: ' + err.message;
        this.isLoading = false;
        console.error('Error al cargar el tutorial:', err);
      }
    });
  }

  getKeys(obj: any): string[] {
    return Object.keys(obj);
  }
}