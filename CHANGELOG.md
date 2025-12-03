# Changelog

Todos los cambios notables en este proyecto serán documentados en este archivo.

El formato se basa en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/),
y este proyecto se adhiere a [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-12-03

### Añadido
- **Generador QR**: Soporte para múltiples tipos (URL, WiFi, VCard, etc.) con validación.
- **Personalización**:
    - Más de 30 marcos creativos (Ticket, Badge, Laptop, etc.).
    - Control de colores (sólidos y gradientes), formas de ojos y puntos.
    - Soporte para logos personalizados.
    - Nivel de corrección de errores ajustable (L, M, Q, H).
- **Escáner**:
    - Integración de `html5-qrcode` con soporte de API nativa `BarcodeDetector`.
    - Detección de múltiples formatos (QR, Barcode, etc.).
    - Control manual de cámara y linterna.
- **Historial**: Persistencia local de códigos generados y escaneados.
- **PWA**:
    - Manifest completo con iconos y screenshots.
    - Soporte offline básico.
    - Share Target y Protocol Handlers (`web+qr://`).
- **Internacionalización**: Soporte completo Español/Inglés con detección automática.
- **UI/UX**:
    - Diseño "Glassmorphism" con fondo dinámico animado.
    - Modo Oscuro/Claro.
    - Tour interactivo para nuevos usuarios.
- **Integraciones**:
    - Google Analytics 4.
    - Google AdSense.
    - Microsoft Clarity.
- **Documentación**: README, CONTRIBUTING, BLUEPRINT, y documentos legales.

### Seguridad
- Implementación de políticas de seguridad estándar.
- No se almacenan datos de usuario en servidores (Client-side only).
