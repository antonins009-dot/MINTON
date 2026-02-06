const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({

  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },
  exposes: {
    './HorizontalNavComponent': './src/app/layouts/horizontal-nav/horizontal-nav.component.ts',
  },

  skip: [
    'rxjs/ajax',
    'rxjs/fetch',
    'rxjs/testing',
    'rxjs/webSocket',
    'lodash-es',           // ✅ Agregar esto
    'lodash-es/debounce' ,  // ✅ Y esto
    'html2canvas',        // ✅ Agregar
    'html2pdf.js'
    // Add further packages you don't need at runtime
  ]

  // Please read our FAQ about sharing libs:
  // https://shorturl.at/jmzH0
  
});
