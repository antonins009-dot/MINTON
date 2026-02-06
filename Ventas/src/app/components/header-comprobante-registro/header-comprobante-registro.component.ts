import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-header-comprobante-registro',
  imports: [CommonModule,FormsModule],
  templateUrl: './header-comprobante-registro.component.html',
  styleUrl: './header-comprobante-registro.component.scss'
})
export class HeaderComprobanteRegistroComponent {
  tipoDocumento: string = '';
  serie: string = '';
  correlativo: string = '';
  moneda: string = 'PEN';
  fechaEmision: string = new Date().toISOString().split('T')[0];

  // Métodos
  abrirModalRecuperar() {
    console.log('Abrir modal recuperar documento');
    // Aquí tu lógica para abrir el modal
  }

  abrirModalItemDetallado() {
    console.log('Abrir modal item detallado');
    // Aquí tu lógica para abrir el modal
  }
}
