"use client"

import { useEffect } from "react"
import { driver } from "driver.js"
import "driver.js/dist/driver.css"

export function AppTour() {
    const startTour = () => {
        const driverObj = driver({
            showProgress: true,
            animate: true,
            allowClose: true,
            doneBtnText: "¡Listo!",
            nextBtnText: "Siguiente",
            prevBtnText: "Anterior",
            steps: [
                {
                    element: '#tour-welcome',
                    popover: {
                        title: '¡Bienvenido a GeneradorQR Pro!',
                        description: 'Tu herramienta profesional para crear y escanear códigos QR. ¡Hagamos un tour rápido!',
                        side: "bottom",
                        align: 'center'
                    }
                },
                {
                    element: '#generate-tab',
                    popover: {
                        title: 'Generar QR',
                        description: 'Aquí puedes crear QRs personalizados con colores, logos y marcos.',
                        side: "bottom",
                        align: 'start'
                    }
                },
                {
                    element: '#scan-tab',
                    popover: {
                        title: 'Escanear QR',
                        description: 'Usa tu cámara o sube una imagen para leer cualquier código QR al instante.',
                        side: "bottom",
                        align: 'start'
                    }
                },
                {
                    element: '#share-btn',
                    popover: {
                        title: 'Compartir',
                        description: 'Comparte tu QR generado directamente por WhatsApp, Email o AirDrop.',
                        side: "top",
                        align: 'end'
                    }
                },
                {
                    element: '#install-btn',
                    popover: {
                        title: 'Instalar App',
                        description: 'Haz clic aquí o en el menú de tu navegador (⋮) y selecciona "Instalar" para tener la App en tu escritorio.',
                        side: "bottom",
                        align: 'end'
                    }
                },
                {
                    element: '#theme-toggle',
                    popover: {
                        title: 'Modo Oscuro / Claro',
                        description: 'Cambia el aspecto de la aplicación según tu preferencia.',
                        side: "bottom",
                        align: 'end'
                    }
                }
            ],
            onDestroyStarted: () => {
                // If the user closes the tour (via X or clicking outside if configured), we mark it as seen.
                // allowClose: true enables the X button and clicking overlay to close.
                driverObj.destroy();
                localStorage.setItem('qr_pro_tour_seen', 'true');
            },
        });

        driverObj.drive();
    }

    useEffect(() => {
        const hasSeenTour = localStorage.getItem('qr_pro_tour_seen')
        const hasSetTheme = localStorage.getItem("theme-preference-set")

        if (!hasSeenTour && hasSetTheme) {
            // Only auto-start if theme is already set (meaning no welcome modal)
            // If theme is NOT set, the WelcomeModal will trigger the tour upon completion
            const timer = setTimeout(() => {
                startTour()
            }, 1500)
            return () => clearTimeout(timer)
        }
    }, [])

    // We expose a global function or use a custom event to trigger it manually if needed, 
    // but for now the Help button in ModeToggle will handle the reset.
    // Actually, let's listen to a custom event for the manual trigger to avoid prop drilling
    useEffect(() => {
        const handleStartTour = () => startTour()
        window.addEventListener('start-tour', handleStartTour)
        return () => window.removeEventListener('start-tour', handleStartTour)
    }, [])

    return null // This component doesn't render anything itself
}
