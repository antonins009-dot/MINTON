import { registerLocaleData } from '@angular/common';
import { Routes } from '@angular/router';
import { RegistroComprobanteComponent } from './view/navigation/registro-comprobante/registro-comprobante.component';
import { VentasComponent } from './view/ventas/ventas.component';


export const routes: Routes = [
    {
        path: '',
        component: VentasComponent 
    },
    {
        path: 'registro-comprobante/:tipoComprobante',
        component: RegistroComprobanteComponent
    }
];
