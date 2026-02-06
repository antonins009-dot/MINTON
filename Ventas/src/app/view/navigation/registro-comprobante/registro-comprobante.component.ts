// registro-comprobante.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TableDetalleComprobanteComponent } from '../../../components/table-detalle-comprobante/table-detalle-comprobante.component'; 
import { HeaderComprobanteRegistroComponent } from '../../../components/header-comprobante-registro/header-comprobante-registro.component';
@Component({
  selector: 'app-registro-comprobante',
  standalone: true,
  imports: [
    CommonModule,
    TableDetalleComprobanteComponent,
    HeaderComprobanteRegistroComponent,
    
  ],
  templateUrl: './registro-comprobante.component.html',
  styleUrl: './registro-comprobante.component.scss'
})
export class RegistroComprobanteComponent implements OnInit {
  tipoComprobante: string = '';
  tituloVista: string = '';
  mostrarCamposEspecificos: any = {};

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // ✅ Lee el parámetro de la URL
    this.tipoComprobante = this.route.snapshot.params['tipoComprobante'];
    console.log('Tipo de comprobante:', this.tipoComprobante);
    
    this.configuracionVista();
  }

  configuracionVista(): void {
    const configs: any = {
      'factura': {
        titulo: 'Registro de Factura',
        serie: 'F001',
        mostrarGuiaRemision: true,
        mostrarDetraccion: true,
        validarRUC: true
      },
      'boleta': {
        titulo: 'Registro de Boleta',
        serie: 'B001',
        mostrarGuiaRemision: false,
        mostrarDetraccion: false,
        validarRUC: false
      },
      'notaCredito': {
        titulo: 'Registro de Nota de Crédito',
        serie: 'NC01',
        mostrarGuiaRemision: false,
        mostrarDetraccion: false,
        validarRUC: true
      },
      'guiaTransportista': {
        titulo: 'Registro de Guía Transportista',
        serie: 'GT01',
        mostrarGuiaRemision: true,
        mostrarDetraccion: false,
        validarRUC: true
      },
      'cotizacion': {
        titulo: 'Registro de Cotización',
        serie: 'COT01',
        mostrarGuiaRemision: false,
        mostrarDetraccion: false,
        validarRUC: false
      },
      'ordenes': {
        titulo: 'Registro de Órdenes',
        serie: 'ORD01',
        mostrarGuiaRemision: false,
        mostrarDetraccion: false,
        validarRUC: false
      }
    };

    const config = configs[this.tipoComprobante];
    if (config) {
      this.tituloVista = config.titulo;
      this.mostrarCamposEspecificos = config;
    } else {
      // Si no existe la configuración, redirigir a ventas
      console.error('Tipo de comprobante no válido:', this.tipoComprobante);
      this.router.navigate(['/ventas']);
    }
  }

  emitirComprobante(): void {
    const endpoint = `/api/comprobantes/${this.tipoComprobante}`;
    console.log('Emitiendo:', endpoint);
    // Aquí irá tu lógica para enviar al backend
  }

  volverAVentas(): void {
    // ✅ Navega correctamente a /ventas
    this.router.navigate(['/ventas']);
  }
}