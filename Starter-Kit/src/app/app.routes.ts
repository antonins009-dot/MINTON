import { loadRemoteModule } from '@angular-architects/native-federation'
import { Routes } from '@angular/router'
import { AuthLayoutComponent } from '@layouts/auth-layout/auth-layout.component'
import { Auth2LayoutComponent } from '@layouts/auth2-layout/auth2-layout.component'
import { MainLayoutComponent } from '@layouts/main-layout/main-layout.component'
import { LoginCodeComponent } from '@views/auth/login-code/login-code.component'
import { LoginComponent } from '@views/auth/login/login.component'
import { SigninSignupComponent } from '@views/auth/signin-signup/signin-signup.component'

export const routes: Routes = [
    {
      path: 'login',
      component: LoginComponent,
      pathMatch: 'full'
    },
    {
      path: 'login-code',
      component: LoginCodeComponent,
      pathMatch: 'full'
    },
    {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./views/pages/pages.route').then((mod) => mod.EXTRA_PAGES_ROUTES),
      },
      // ✅ Ruta para el remote de Ventas
      {
        path: 'ventas',
        loadChildren: () =>
          loadRemoteModule('Ventas', './routes')
            .then(m => m.routes)
      },
      {
        path: 'compras',
        loadComponent: () =>
          loadRemoteModule('Compras', './Component')
        .then(m => m.AppComponent)
      },
      {
        path: 'inventario',
        loadComponent: () => 
          loadRemoteModule('Inventario','./Component')
        .then(m => m.AppComponent)
      }
    ]
  },
    
  {
    path: 'auth',
    component: AuthLayoutComponent,
    loadChildren: () =>
      import('./views/auth/auth.route').then((mod) => mod.AUTH_ROUTES),
  },
  {
    path: 'auth',
    component: Auth2LayoutComponent,
    loadChildren: () =>
      import('./views/auth/auth-2.route').then((mod) => mod.AUTH2_ROUTES),
  },
  {
    path: 'auth/signin-signup',
    component: SigninSignupComponent,
    data: { title: 'Auth Pages' },
  },
  {
    path: 'pages',
    loadChildren: () =>
      import('./views/other-pages/other-pages.route').then(
        (mod) => mod.PAGES_ROUTES
      ),
  },
  {
    path: 'terminos-condiciones',
     loadComponent: () => 
      import('./configuracion/terminos-condiciones/terminos-condiciones.component')
        .then(m => m.TerminosCondicionesComponent),
    data: { title: 'Términos y Condiciones' }
  }
]
