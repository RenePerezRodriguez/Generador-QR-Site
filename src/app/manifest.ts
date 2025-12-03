import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'GeneradorQR.site',
    short_name: 'GeneradorQR',
    description: 'Generador y Lector de códigos QR profesional y gratuito con diseños personalizados.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#000000',
    orientation: 'portrait',
    categories: ['productivity', 'utilities', 'tools'],
    lang: 'es',
    icons: [
      {
        src: '/assets/web-app-manifest-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/assets/web-app-manifest-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/assets/maskable.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable'
      }
    ],
    screenshots: [
      {
        src: '/assets/screenshots/mobile.png',
        sizes: '375x667',
        type: 'image/png',
        form_factor: 'narrow',
        label: 'Generador QR Móvil'
      },
      {
        src: '/assets/screenshots/desktop.png',
        sizes: '1920x1080',
        type: 'image/png',
        form_factor: 'wide',
        label: 'Generador QR Escritorio'
      }
    ],
    share_target: {
      action: '/es',
      method: 'GET',
      enctype: 'application/x-www-form-urlencoded',
      params: {
        title: 'title',
        text: 'text',
        url: 'url'
      }
    },
    protocol_handlers: [
      {
        protocol: 'web+qr',
        url: '/es?text=%s'
      }
    ],
    display_override: ['window-controls-overlay', 'standalone', 'minimal-ui'],
    shortcuts: [
      {
        name: 'Escanear QR',
        short_name: 'Escanear',
        description: 'Abrir el lector de códigos QR',
        url: '/es?tab=scan',
        icons: [{ src: '/assets/web-app-manifest-192x192.png', sizes: '192x192' }]
      },
      {
        name: 'Generar QR',
        short_name: 'Generar',
        description: 'Crear un nuevo código QR',
        url: '/es?tab=generate',
        icons: [{ src: '/assets/web-app-manifest-192x192.png', sizes: '192x192' }]
      }
    ]
  }
}
