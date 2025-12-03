# Guía de Contribución

¡Gracias por tu interés en contribuir a **GeneradorQR.site**! 🎉

Este documento establece las pautas para contribuir al proyecto. Seguir estas directrices ayuda a comunicar que respetas el tiempo de los desarrolladores que gestionan y desarrollan este proyecto de código abierto. A cambio, ellos deben abordar tu contribución con respeto y agradecimiento.

## Código de Conducta

Este proyecto y todos los que participan en él se rigen por el [Código de Conducta](CODE_OF_CONDUCT.md). Al participar, se espera que cumplas con este código. Por favor, reporta cualquier comportamiento inaceptable.

## ¿Cómo puedo contribuir?

### Reportando Bugs 🐛

Si encuentras un error, por favor crea un **Issue** detallado incluyendo:
*   Pasos para reproducir el error.
*   Comportamiento esperado vs. comportamiento real.
*   Capturas de pantalla (si aplica).
*   Navegador y Sistema Operativo.

### Sugiriendo Mejoras 💡

Las sugerencias de nuevas funcionalidades son bienvenidas. Abre un **Issue** con la etiqueta `enhancement` y describe tu idea con el mayor detalle posible.

### Pull Requests code_pull_request

1.  **Fork & Clone**: Haz un fork del repositorio y clónalo localmente.
2.  **Branch**: Crea una rama descriptiva para tu trabajo (`git checkout -b feature/nueva-funcionalidad` o `fix/bug-critico`).
3.  **Code**: Escribe código limpio y sigue el estilo existente (TypeScript, Tailwind).
4.  **Test**: Asegúrate de que el proyecto compila (`npm run build`) y no hay errores de lint (`npm run lint`).
5.  **Commit**: Usa mensajes de commit claros y convencionales (ej: `feat: agregar nuevo marco de navidad`).
6.  **Push & PR**: Sube tus cambios y abre un Pull Request hacia la rama `development`.

## Flujo de Trabajo Git

Utilizamos un flujo de trabajo basado en ramas:
*   `main`: Código estable y desplegado en producción. **No hacer push directo aquí.**
*   `development`: Rama de integración principal. Todas las PRs deben apuntar aquí.
*   `deploy`: Rama específica para disparar despliegues (si aplica).

## Estándares de Código

*   Usamos **ESLint** y **Prettier**.
*   Preferimos componentes funcionales de React.
*   Utiliza tipos explícitos de TypeScript siempre que sea posible.
*   Los componentes UI deben ser reutilizables y estar en `src/components/ui` si son genéricos.

¡Gracias por tu ayuda!
