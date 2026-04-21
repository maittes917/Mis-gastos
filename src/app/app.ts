import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {

  // SIGNAL
  gastos = signal<any[]>([]);

  // CONTROL FORM
  mostrar = false;

  nombre: string = '';
  monto: number = 0;
  categoria: string = '';
  fecha: string = '';

  // MOSTRAR / OCULTAR FORM
  toggle() {
    this.mostrar = !this.mostrar;
  }

  // AGREGAR
  agregarGasto() {
    if (this.nombre && this.monto) {
      this.gastos.update(lista => [
        ...lista,
        {
          nombre: this.nombre,
          monto: this.monto,
          categoria: this.categoria,
          fecha: this.fecha
        }
      ]);

      this.toggle();

      this.nombre = '';
      this.monto = 0;
      this.categoria = '';
      this.fecha = '';
    }
  }

  // ELIMINAR
  eliminar(i: number) {
    this.gastos.update(lista =>
      lista.filter((_, index) => index !== i)
    );
  }

}