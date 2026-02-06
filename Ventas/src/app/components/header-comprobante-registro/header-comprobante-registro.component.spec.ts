import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderComprobanteRegistroComponent } from './header-comprobante-registro.component';

describe('HeaderComprobanteRegistroComponent', () => {
  let component: HeaderComprobanteRegistroComponent;
  let fixture: ComponentFixture<HeaderComprobanteRegistroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderComprobanteRegistroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderComprobanteRegistroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
