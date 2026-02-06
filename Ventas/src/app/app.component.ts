import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common'; 

interface Venta {
  id: number;
  cliente: string;
  producto: string;
  total: number;
  estado: string;
}
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Ventas';

    ventas: Venta[] = [
    { id: 1, cliente: 'Juan Pérez', producto: 'Laptop HP', total: 1200, estado: 'Completado' },
    { id: 2, cliente: 'María García', producto: 'Mouse Logitech', total: 45, estado: 'Pendiente' },
    { id: 3, cliente: 'Carlos López', producto: 'Teclado Mecánico', total: 89, estado: 'Completado' },
  ];

  constructor() { }

  ngOnInit(): void {
    console.log('✅ Componente Ventas cargado desde Remote');
    console.log('🎨 Estilos de Minton:', this.verificarEstilos());
  }

  verificarEstilos(): boolean {
    // Verificar si Bootstrap está cargado
    const hasBootstrap = document.querySelector('link[href*="bootstrap"]') !== null;
    const hasMintonCSS = document.querySelector('link[href*="app.min.css"]') !== null;
    
    console.log('Bootstrap cargado:', hasBootstrap);
    console.log('Minton CSS cargado:', hasMintonCSS);
    
    return hasBootstrap && hasMintonCSS;
  }
}
