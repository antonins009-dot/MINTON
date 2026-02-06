import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistroComprobanteComponent } from './registro-comprobante.component';

describe('RegistroComprobanteComponent', () => {
  let component: RegistroComprobanteComponent;
  let fixture: ComponentFixture<RegistroComprobanteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroComprobanteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistroComprobanteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
