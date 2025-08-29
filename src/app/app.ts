import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('mi-primer-app');

  public formData = {
    IDENTIFICACION: null,
    NOMBRE_COMPLETO: '',
    CORREO: '',
    FECHA_NACIMIENTO: '',
    EDAD: '',
    CIUDAD: '',
    SEXO: '',
    DEPARTAMENTO: ''
  };

  public message: string | null = null;

  constructor(private http: HttpClient) {}

  public onSubmit(): void {
    this.http.post('/api/vi/registrar', this.formData).subscribe({
      next: (response: any) => {
        this.message = 'Registro exitoso!';
        console.log(response);
      },
      error: (error) => {
        this.message = 'Error en el registro.';
        console.error(error);
      }
    });
  }
}
