import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private baseUrl = environment.baseUrl;
  private usuariosEndpoint = environment.usuarios;

  constructor(private http: HttpClient) { }

  // Método para login
  login(credentials: { email: string, password: string }): Observable<any> {
    // Verificar solo la existencia del usuario por email
    // (la contraseña se ignora para esta implementación académica)
    return this.http.get<any[]>(`${this.baseUrl}/${this.usuariosEndpoint}`, {
      params: { email: credentials.email }
    }).pipe(
      map(usuarios => {
        if (usuarios && usuarios.length > 0) {
          // Usuario encontrado, retornar los datos del usuario
          return usuarios[0];
        } else {
          throw new Error('Usuario no encontrado');
        }
      })
    );
  }

  // Método para registro
  register(userData: { nombre: string, apellido: string, email: string, password: string }): Observable<any> {
    // Enviar datos de usuario al endpoint de usuarios
    return this.http.post<any>(`${this.baseUrl}/${this.usuariosEndpoint}`, userData);
  }

  // Método para obtener un usuario por ID (si es necesario)
  getUserById(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/${this.usuariosEndpoint}/${id}`);
  }

  // Método para obtener todos los usuarios (si es necesario)
  getAllUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/${this.usuariosEndpoint}`);
  }

  // Método para actualizar un usuario (si es necesario)
  updateUser(id: number, userData: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/${this.usuariosEndpoint}/${id}`, userData);
  }

  // Método para eliminar un usuario (si es necesario)
  deleteUser(id: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/${this.usuariosEndpoint}/${id}`);
  }
}
