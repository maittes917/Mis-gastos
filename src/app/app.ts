import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Sidebar } from './layout/sidebar/sidebar';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';

// 🔥 IMPORTANTE
import { ListaGastosComponent } from './features/gastos/lista-gastos/lista-gastos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Sidebar,
    Header,
    Footer,
    ListaGastosComponent   // ✅ AQUÍ ES LA CLAVE
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.css']
})
export class AppComponent {

  gastos = signal<any[]>([]);
  mostrar = false;

  nombre: string = '';
  monto: number = 0;
  categoria: string = '';
  fecha: string = '';

  toggle() {
    this.mostrar = !this.mostrar;
  }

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

  eliminar(i: number) {
    this.gastos.update(lista =>
      lista.filter((_, index) => index !== i)
    );
  }
}
