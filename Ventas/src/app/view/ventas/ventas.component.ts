// ventas.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';

export type MenuItemTypes = {
    key: string;
    label: string;
    url: string;
    isTitle?: boolean;
}

@Component({
  selector: 'app-ventas',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet],
  templateUrl: './ventas.component.html',
  styleUrls: ['./ventas.component.scss']
})
export class VentasComponent {
  
  ventas = [
    { id: 1, cliente: 'Juan Pérez', producto: 'Laptop', total: 1500, estado: 'Completado' },
    { id: 2, cliente: 'María López', producto: 'Mouse', total: 25, estado: 'Pendiente' },
  ];

  // ✅ URLs actualizadas para apuntar a registro-comprobante
  menuItems: MenuItemTypes[] = [
    {
        key: 'factura',
        label: 'Factura',
        url: './registro-comprobante/factura', // ✅ Cambiado
        isTitle: false
    },
    {
        key: 'boleta',
        label: 'Boleta',
        url: './registro-comprobante/boleta', // ✅ Cambiado
        isTitle: false
    },
    {
        key: 'notaCredito',
        label: 'Nota de Crédito',
        url: './registro-comprobante/notaCredito', // ✅ Cambiado
        isTitle: false
    },
    {
        key: 'guiaTransportista',
        label: 'Guía Transportista',
        url: './registro-comprobante/guiaTransportista', // ✅ Cambiado
        isTitle: false
    },
    {
        key: 'cotizacion',
        label: 'Cotización',
        url: './registro-comprobante/cotizacion', // ✅ Cambiado
        isTitle: false
    },
    {
        key: 'ordenes',
        label: 'Órdenes',
        url: './registro-comprobante/ordenes', // ✅ Cambiado
        isTitle: false
    }
  ];
}