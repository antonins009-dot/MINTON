import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';

import html2pdf from 'html2pdf.js'; 
@Component({
  selector: 'app-terminos-condiciones',
  imports: [CommonModule],
  templateUrl: './terminos-condiciones.component.html',
  styleUrl: './terminos-condiciones.component.scss'
})
export class TerminosCondicionesComponent {

  constructor(private location: Location) {} // ← Para el botón volver

  ngOnInit() {
    // Comentar esto si NO quieres descarga automática al cargar
    // setTimeout(() => {
    //   this.generarPDF();
    // }, 500);
  }

  generarPDF() {
    const element = document.getElementById('terminos-content');
    
    // ← Corrección 2: Validar que element no sea null
    if (!element) {
      console.error('No se encontró el elemento terminos-content');
      return;
    }

    const opt = {
      margin: 1,
      filename: 'Terminos-y-Condiciones-RAPIFAC.pdf',
      image: { 
        type: 'jpeg' as const,  // ← AGREGAR "as const"
        quality: 0.98 
      },
      html2canvas: {
        scale: 2,
        useCORS: true,
        letterRendering: true
      },
      jsPDF: {
        unit: 'in' as const,  // ← AGREGAR "as const"
        format: 'letter' as const,  // ← AGREGAR "as const"
        orientation: 'portrait' as const  // ← AGREGAR "as const"
      }
    };

    // ← Corrección 3: era html2pff(), ahora es html2pdf()
    html2pdf().set(opt).from(element).save();
  }

  descargarPDF() {
    this.generarPDF();
  }

  verPDF() {
    const element = document.getElementById('terminos-content');
    
    // ← Corrección 4: Validar element
    if (!element) {
      console.error('No se encontró el elemento terminos-content');
      return;
    }
    
       const opt = {
      margin: 1,
      filename: 'Terminos-y-Condiciones-RAPIFAC.pdf',
      image: { 
        type: 'jpeg' as const,  // ← AGREGAR "as const"
        quality: 0.98 
      },
      html2canvas: { scale: 2 },
      jsPDF: { 
        unit: 'in' as const,  // ← AGREGAR "as const"
        format: 'letter' as const,  // ← AGREGAR "as const"
        orientation: 'portrait' as const  // ← AGREGAR "as const"
      },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };

    // Abrir en nueva pestaña
    html2pdf().set(opt).from(element).outputPdf('dataurlnewwindow');
  }

  // ← Corrección 5: Agregar método volver
  volver() {
    this.location.back();
  }
}
