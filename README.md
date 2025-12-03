# GeneradorQR.site 📱✨

![License](https://img.shields.io/github/license/RenePerezRodriguez/Generador-QR-Site)
![Version](https://img.shields.io/github/package-json/v/RenePerezRodriguez/Generador-QR-Site)
![Issues](https://img.shields.io/github/issues/RenePerezRodriguez/Generador-QR-Site)
![Pull Requests](https://img.shields.io/github/issues-pr/RenePerezRodriguez/Generador-QR-Site)

**GeneradorQR.site** es una Progressive Web App (PWA) moderna y gratuita para crear, personalizar y escanear códigos QR. Diseñada con un enfoque en la privacidad, el rendimiento y una experiencia de usuario premium.

🔗 **Sitio Web:** [https://generadorqr.site](https://generadorqr.site)

## 🚀 Características Principales

*   **Generación Versátil:** Crea QRs para URLs, WiFi, VCards, E-mail, SMS y más.
*   **Personalización Avanzada:**
    *   Múltiples estilos de puntos y esquinas.
    *   Colección de más de 30 marcos creativos (Ticket, Badge, Laptop, etc.).
    *   Soporte para logos personalizados y colores/gradientes.
    *   Nivel de corrección de errores ajustable (L, M, Q, H).
*   **Escáner Integrado:** Lector de códigos QR y de barras optimizado con API nativa del navegador.
*   **Privacidad Primero:** Todo el procesamiento se realiza en el navegador (Client-side).
*   **PWA Instalable:** Funciona offline y se puede instalar como una app nativa en iOS y Android.
*   **Historial Local:** Guarda tus diseños y escaneos recientes en tu dispositivo.
*   **Internacionalización:** Disponible en Español e Inglés.

## 🛠️ Stack Tecnológico

*   **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
*   **Lenguaje:** [TypeScript](https://www.typescriptlang.org/)
*   **Estilos:** [Tailwind CSS](https://tailwindcss.com/) + [Shadcn/ui](https://ui.shadcn.com/)
*   **QR Core:** `qr-code-styling` + `html5-qrcode`
*   **Estado & I18n:** React Hooks + `next-intl`
*   **Animaciones:** `tailwindcss-animate` + CSS nativo

## 📦 Instalación y Desarrollo

1.  **Clonar el repositorio:**
    ```bash
    git clone https://github.com/RenePerezRodriguez/Generador-QR-Site.git
    cd Generador-QR-Site
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    ```

3.  **Configurar variables de entorno:**
    Copia el archivo de ejemplo y añade tus claves (opcional para desarrollo local básico):
    ```bash
    cp .env.local.example .env.local
    ```

4.  **Iniciar servidor de desarrollo:**
    ```bash
    npm run dev
    ```
    Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🤝 Contribución

¡Las contribuciones son bienvenidas! Por favor, lee nuestro [CONTRIBUTING.md](CONTRIBUTING.md) para detalles sobre nuestro código de conducta y el proceso para enviarnos Pull Requests.

1.  Haz un Fork del proyecto.
2.  Crea tu rama de funcionalidad (`git checkout -b feature/AmazingFeature`).
3.  Haz Commit de tus cambios (`git commit -m 'Add some AmazingFeature'`).
4.  Haz Push a la rama (`git push origin feature/AmazingFeature`).
5.  Abre un Pull Request.

## 📄 Licencia

Distribuido bajo la licencia MIT. Ver `LICENSE` para más información.

## 📞 Contacto

Desarrollado por **SafeSoft.tech**
*   GitHub: [@RenePerezRodriguez](https://github.com/RenePerezRodriguez)
*   Web: [safesoft.tech](https://safesoft.tech)
