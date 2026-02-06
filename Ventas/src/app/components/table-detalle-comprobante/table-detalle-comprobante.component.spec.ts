import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableDetalleComprobanteComponent } from './table-detalle-comprobante.component';

describe('TableDetalleComprobanteComponent', () => {
  let component: TableDetalleComprobanteComponent;
  let fixture: ComponentFixture<TableDetalleComprobanteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableDetalleComprobanteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableDetalleComprobanteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
