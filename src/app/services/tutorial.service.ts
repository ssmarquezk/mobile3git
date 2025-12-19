import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class TutorialService {

  private baseUrl = environment.baseUrl;
  private endpoint = environment.tutoriales;

  constructor(private http: HttpClient) { }

  //obtener todos los tutoriales
  getTutoriales(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/${this.endpoint}`);
  }

  //obtener un tutorial por ID
  getTutorialById(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/${this.endpoint}/${id}`);
  }

  //crear un nuevo tutorial
  createTutorial(tutorialData: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/${this.endpoint}`, tutorialData);
  }

  //eliminar un tutorial por ID
  deleteTutorial(id: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/${this.endpoint}/${id}`, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
}