# Blueprint Técnico: GeneradorQR.site

Este documento describe la arquitectura técnica, la estructura del proyecto y las decisiones de diseño clave para el desarrollo y mantenimiento de la aplicación.

## 1. Arquitectura General

La aplicación es una **Progressive Web App (PWA)** construida sobre **Next.js** (App Router). Funciona principalmente del lado del cliente (Client-Side) para la generación y escaneo de QRs, garantizando privacidad y rendimiento.

### Diagrama de Alto Nivel
```mermaid
graph TD
    User[Usuario] -->|Visita| CDN[Vercel Edge Network]
    CDN -->|Sirve| PWA[Next.js PWA]
    PWA -->|Genera QR| Lib1[qr-code-styling]
    PWA -->|Escanea QR| Lib2[html5-qrcode]
    PWA -->|Persistencia| LocalStorage[Browser LocalStorage]
    PWA -->|Analytics| GA[Google Analytics 4]
    PWA -->|Ads| AdSense[Google AdSense]
```

## 2. Estructura de Directorios

```
/
├── .github/              # Plantillas de Issues y PR
├── docs/                 # Documentación técnica adicional
├── public/               # Activos estáticos (imágenes, iconos, ads.txt)
├── src/
│   ├── app/              # Rutas de Next.js (App Router)
│   │   ├── [locale]/     # Rutas internacionalizadas (es/en)
│   │   ├── api/          # Endpoints de API (si aplica)
│   │   └── layout.tsx    # Layout raíz con Providers y Metadata
│   ├── components/       # Componentes React
│   │   ├── qr-generator/ # Componentes específicos del dominio QR
│   │   ├── ui/           # Componentes base (Shadcn UI)
│   │   └── ...
│   ├── lib/              # Utilidades y configuraciones
│   ├── messages/         # Archivos de traducción (JSON)
│   └── styles/           # Estilos globales (CSS)
├── ...config files       # (tailwind, next, tsconfig, etc.)
```

## 3. Stack Tecnológico

| Capa | Tecnología | Justificación |
| :--- | :--- | :--- |
| **Core** | Next.js 16 | SSR/SSG, Routing robusto, optimización de imágenes. |
| **Lenguaje** | TypeScript | Tipado estático para reducir errores en tiempo de ejecución. |
| **Estilos** | Tailwind CSS v4 | Desarrollo rápido, bundle size reducido. |
| **UI Kit** | Shadcn/ui | Componentes accesibles y personalizables (basados en Radix). |
| **QR Engine** | qr-code-styling | Librería potente para QRs con estilos y logos. |
| **Scanner** | html5-qrcode | Soporte robusto de cámaras y formatos de código. |
| **I18n** | next-intl | Internacionalización ligera y compatible con App Router. |
| **PWA** | @ducanh2912/next-pwa | Generación automática de Service Workers. |

## 4. Flujos de Datos Clave

### Generación de QR
1.  Usuario introduce datos y selecciona opciones (color, marco).
2.  React State (`options`) se actualiza.
3.  `useEffect` en `QRPreview` detecta cambios.
4.  `qr-code-styling` renderiza el QR en un elemento Canvas/SVG.

### Escaneo de QR
1.  `QRScanner` inicializa `Html5Qrcode`.
2.  Solicita permisos de cámara al navegador.
3.  Si es soportado, usa `BarcodeDetector` (API nativa) para rendimiento.
4.  Al detectar, decodifica y emite el resultado.

### Historial
1.  Custom Hook `useQRHistory` gestiona el estado.
2.  Al generar o escanear, se añade un ítem al array.
3.  El array se sincroniza con `localStorage` bajo la key `qr-history`.

## 5. Estrategia de Despliegue

*   **Plataforma:** Vercel (Recomendado) o Netlify.
*   **Build:** `npm run build` genera una exportación estática/híbrida.
*   **CI/CD:** GitHub Actions (configurado para PRs y Push a main).

## 6. Seguridad y Privacidad

*   **Datos:** No se envían datos de QRs a ningún servidor. Todo ocurre en el navegador del usuario.
*   **Dependencias:** Auditorías regulares con `npm audit`.
*   **Headers:** Configuración de seguridad estándar (CSP, HSTS) gestionada por Next.js.
