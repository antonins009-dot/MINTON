import { DOCUMENT } from '@angular/common'
import { Component, EventEmitter, Inject, inject, Output,ViewChild,TemplateRef } from '@angular/core'
import { NgbDropdownModule,NgbModal } from '@ng-bootstrap/ng-bootstrap'
import { Store } from '@ngrx/store'
import { Router } from '@angular/router'
import { changetheme } from '@store/layout/layout-action'
import { getLayoutColor } from '@store/layout/layout-selector'
import { SimplebarAngularModule } from 'simplebar-angular'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import {
  Apps,
  Languages,
  MegaMenuOptions,
  Notifications,
  otherOptions,
  ProfileMenus,
  splitArray,
  type ProfileMenuItem
} from './data'
import { LogoBoxComponent } from '@component/logo-box.component'

type FullScreenTypes = {
  requestFullscreen?: () => Promise<void>
  mozRequestFullScreen?: () => Promise<void>
  mozCancelFullScreen?: () => Promise<void>
  msExitFullscreen?: () => Promise<void>
  webkitExitFullscreen?: () => Promise<void>
  mozFullScreenElement?: Element
  msFullscreenElement?: Element
  webkitFullscreenElement?: Element
  msRequestFullscreen?: () => Promise<void>
  mozRequestFullscreen?: () => Promise<void>
  webkitRequestFullscreen?: () => Promise<void>
}

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [NgbDropdownModule, SimplebarAngularModule, LogoBoxComponent,CommonModule,FormsModule],
  templateUrl: './topbar.component.html',
  styles: ``,
})
export class TopbarComponent {
  @Output() mobileMenuButtonClicked = new EventEmitter()
  @Output() settingButtonClicked = new EventEmitter()

  @ViewChild('supportModal') supportModal!:TemplateRef<any>
  
  element!: FullScreenTypes
  notificationList = Notifications
  profileList = ProfileMenus
  newOptions = otherOptions
  megaMenuList = MegaMenuOptions
  languages = Languages

  chunk_size = 3
  appsChunks = splitArray([...Apps], this.chunk_size)

  store = inject(Store)
  private router = inject(Router)
  private modalService = inject(NgbModal)

  supportData = {
    type: '',
    message: ''
  }

  constructor(@Inject(DOCUMENT) private document: Document & FullScreenTypes) {
    this.element = this.document.documentElement as FullScreenTypes
  }

  changeTheme() {
    const color = document.documentElement.getAttribute('data-bs-theme')
    if (color == 'light') {
      this.store.dispatch(changetheme({ color: 'dark' }))
    } else {
      this.store.dispatch(changetheme({ color: 'light' }))
    }
    this.store.select(getLayoutColor).subscribe((color) => {
      document.documentElement.setAttribute('data-bs-theme', color)
    })
  }

  handleProfileMenuClick(item: ProfileMenuItem){
    if(item.action){
      switch (item.action){
        case 'openSupport':
          this.openSupportModal();
          break
        default:
          break
      }
    }
    else if (item.redirectTo && item.redirectTo !== "#"){
      // console.log("Navegar a:", item.redirectTo)
      if (item.redirectTo.startsWith('http://') || item.redirectTo.startsWith('https://')) {
        if(item.target === '_blank'){
          window.open(item.redirectTo, '_blank')
        }else{
          window.location.href = item.redirectTo;
        }
      }
      else {
        if(item.target === '_blank'){
          const url = this.router.serializeUrl
          (
            this.router.createUrlTree([item.redirectTo])
          );
          window.open(url, '_blank');
        }else 
        {
          this.router.navigate([item.redirectTo])
        }
      } 
    }
  }

  // Abrir modal de soporte
  openSupportModal() {
    // Resetear datos
    this.supportData = {
      type: '',
      message: ''
    }

    // Abrir modal
    this.modalService.open(this.supportModal, {
      centered: true,
      size: 'lg',
      backdrop: 'static',
      scrollable: true
    })
  }

  // Enviar consulta de soporte
  submitSupport(modal: any) {
    if (!this.supportData.type || !this.supportData.message) {
      return
    }

    console.log('Datos de soporte:', this.supportData)

    // Aquí puedes llamar a tu servicio para enviar los datos
    // Ejemplo: this.supportService.sendRequest(this.supportData).subscribe(...)

    alert('Tu consulta ha sido enviada exitosamente. Te contactaremos pronto.')
    
    modal.close()
    
    // Resetear formulario
    this.supportData = {
      type: '',
      message: ''
    }
  }

  // set Fullscreen
  fullscreen() {
    document.body.classList.toggle('fullscreen-enable')
    if (
      !document.fullscreenElement &&
      !this.element.mozFullScreenElement &&
      !this.element.webkitFullscreenElement
    ) {
      if (this.element.requestFullscreen) {
        this.element.requestFullscreen()
      } else if (this.element.mozRequestFullScreen) {
        /* Firefox */
        this.element.mozRequestFullScreen()
      } else if (this.element.webkitRequestFullscreen) {
        /* Chrome, Safari and Opera */
        this.element.webkitRequestFullscreen()
      } else if (this.element.msRequestFullscreen) {
        /* IE/Edge */
        this.element.msRequestFullscreen()
      }
    } else {
      if (this.document.exitFullscreen) {
        this.document.exitFullscreen()
      } else if (this.document.mozCancelFullScreen) {
        /* Firefox */
        this.document.mozCancelFullScreen()
      } else if (this.document.webkitExitFullscreen) {
        /* Chrome, Safari and Opera */
        this.document.webkitExitFullscreen()
      } else if (this.document.msExitFullscreen) {
        /* IE/Edge */
        this.document.msExitFullscreen()
      }
    }
  }

  settingButton() {
    this.settingButtonClicked.emit()
  }

  toggleMobileMenu() {
    document.querySelector('.navbar-toggle')?.classList.toggle('open')
    this.mobileMenuButtonClicked.emit()
  }
}
