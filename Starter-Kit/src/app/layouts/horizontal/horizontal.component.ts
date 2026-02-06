// horizontal.component.ts (HOST)
import { Component, inject } from '@angular/core'
import { Router, RouterModule, NavigationEnd } from '@angular/router'
import { FooterComponent } from '@layouts/footer/footer.component'
import { HorizontalNavComponent } from '@layouts/horizontal-nav/horizontal-nav.component'
import { RightSidebarComponent } from '@layouts/right-sidebar/right-sidebar.component'
import { TopbarComponent } from '@layouts/topbar/topbar.component'
import { NgbOffcanvas } from '@ng-bootstrap/ng-bootstrap'
import { CommonModule } from '@angular/common'
import { filter } from 'rxjs/operators'

@Component({
  selector: 'app-horizontal',
  standalone: true,
  imports: [
    CommonModule,
    TopbarComponent,
    HorizontalNavComponent,
    FooterComponent,
    RouterModule,
  ],
  templateUrl: './horizontal.component.html',
  styleUrls: ['./horizontal.component.scss'],
})
export class HorizontalComponent {
  showHorizontalNav = true

  private router = inject(Router)
  private offcanvasService = inject(NgbOffcanvas)

  ngOnInit(): void {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.checkRoute(event.urlAfterRedirects)
      })
    
    this.checkRoute(this.router.url)
  }

  checkRoute(url: string): void {
    // ✅ Ocultar nav si la URL contiene "/registro-comprobante/"
    this.showHorizontalNav = !url.includes('/registro-comprobante/')
    
    console.log('🔍 Route:', url, '| Show Nav:', this.showHorizontalNav)
  }

  onSettingsButtonClicked(): void {
    this.offcanvasService.open(RightSidebarComponent, { position: 'end' })
  }

  onToggleMobileMenu(): void {
    document.getElementById('topnav-menu-content')?.classList.toggle('show')
  }
}