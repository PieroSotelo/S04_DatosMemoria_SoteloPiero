import { Component } from '@angular/core';

interface Mascota {
  id: number;
  nombre: string;
  especie: string;
  edad: number;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent {
  mascotas: Mascota[] = [];
  siguienteId: number = 1;
  nombre: string = '';
  especie: string = '';
  edad: number | null = null;
  editando: boolean = false;
  idEditando: number | null = null;

  guardar(): void {
    if (!this.nombre || !this.especie || this.edad === null) {
      return;
    }

    if (this.editando && this.idEditando !== null) {
      this.mascotas = this.mascotas.map((mascota) =>
        mascota.id === this.idEditando
          ? {
              ...mascota,
              nombre: this.nombre,
              especie: this.especie,
              edad: this.edad as number
            }
          : mascota
      );
    } else {
      this.mascotas.push({
        id: this.siguienteId,
        nombre: this.nombre,
        especie: this.especie,
        edad: this.edad as number
      });
      this.siguienteId += 1;
    }

    this.limpiar();
  }

  editar(mascota: Mascota): void {
    this.nombre = mascota.nombre;
    this.especie = mascota.especie;
    this.edad = mascota.edad;
    this.editando = true;
    this.idEditando = mascota.id;
  }

  eliminar(id: number): void {
    this.mascotas = this.mascotas.filter((mascota) => mascota.id !== id);

    if (this.idEditando === id) {
      this.limpiar();
    }
  }

  limpiar(): void {
    this.nombre = '';
    this.especie = '';
    this.edad = null;
    this.editando = false;
    this.idEditando = null;
  }
}
