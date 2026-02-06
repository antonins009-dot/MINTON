export type MenuItemTypes= {
    key: string
    label: string
    isTitle?:boolean
    url?:string  
}


export const VENTAS_MENU_ITEMS: MenuItemTypes[] = [
    {
        key: 'factura',
        label: 'Factura',
        url: './factura',
        isTitle: false
    },
    {
        key: 'boleta',
        label: 'Boleta',
        url: './boleta',
        isTitle: false
    },
    {
        key: 'notaCredito',
        label: 'NotaCredito',
        url: './notaCredito',
        isTitle: false
    },
    {
        key: 'guiaTransportista',
        label: 'GuiaTransportista',
        url: './factura',
        isTitle: false
    },
    {
        key: 'cotizacion',
        label: 'Cotizacion',
        url: './cotizacion',
        isTitle: false
    },
    {
        key: 'transporte',
        label: 'Transporte',
        url: './transporte',
        isTitle: false
    },
]