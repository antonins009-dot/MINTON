import { CommonModule } from '@angular/common'
import { Component, inject, OnInit } from '@angular/core'
import {
  FormsModule,
  ReactiveFormsModule,
  UntypedFormBuilder,
  Validators,
  type UntypedFormGroup,
} from '@angular/forms'
import { Router, RouterModule } from '@angular/router'
import { Store } from '@ngrx/store'
import { OauthService } from '../services/oauth.service'

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styles: ``,
})
export class LoginComponent implements OnInit {
  signinForm!: UntypedFormGroup
  submitted: boolean = false

  public fb = inject(UntypedFormBuilder)
  store = inject(Store)
  router = inject(Router)
  private oauthService = inject(OauthService)

  ngOnInit(): void {
    console.log('🎯 [LOGIN] Componente inicializado') // ← AQUÍ
    console.log('🎯 [LOGIN] OauthService inyectado:', this.oauthService) // ← AQUÍ
          this.oauthService.iniciarOAuth()

    this.signinForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]]
    })
    // this.oauthService.iniciarOAuth()

  }

  onSubmit(): void {
    console.log('🔵 [LOGIN] onSubmit() llamado') // ← AQUÍ
    console.log('🔵 [LOGIN] submitted:', this.submitted) // ← AQUÍ
    
    this.submitted = true
    
    console.log('🔐 [LOGIN] Llamando a iniciarOAuth()...') // ← AQUÍ
    
    try {
      this.oauthService.iniciarOAuth()
      console.log('✅ [LOGIN] iniciarOAuth() ejecutado') // ← AQUÍ
    } catch (error) {
      console.error('❌ [LOGIN] Error al llamar iniciarOAuth():', error) // ← AQUÍ
    }
  }
}