import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lista-gastos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lista-gastos.html',
  styleUrls: ['./lista-gastos.css']
})
export class ListaGastosComponent {

  gastos: any[] = [
    {
      descripcion: 'Vivienda',
      monto: 500000,
      categoria: 'Servicios',
      fecha: '2026-05-01'
    },
    {
      descripcion: 'Alimentación',
      monto: 200000,
      categoria: 'Comida',
      fecha: '2026-05-05'
    },
    {
      descripcion: 'Transporte',
      monto: 120000,
      categoria: 'Movilidad',
      fecha: '2026-05-07'
    }
  ];

  nuevoGasto = {
    descripcion: '',
    monto: 0,
    categoria: '',
    fecha: ''
  };

  mostrarModal = false;

  abrirModal() {
    this.mostrarModal = true;
  }

  cerrarModal() {
    this.mostrarModal = false;
  }

  agregarGasto() {
    if (!this.nuevoGasto.descripcion || !this.nuevoGasto.monto) {
      alert('Todos los campos son obligatorios');
      return;
    }

    this.gastos.push({ ...this.nuevoGasto });

    this.nuevoGasto = {
      descripcion: '',
      monto: 0,
      categoria: '',
      fecha: ''
    };

    this.cerrarModal();
  }

  eliminarGasto(index: number) {
    this.gastos.splice(index, 1);
  }

  get total() {
    return this.gastos.reduce((sum, g) => sum + Number(g.monto), 0);
  }

}
