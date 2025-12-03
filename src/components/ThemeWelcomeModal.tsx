"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Moon, Sun } from "lucide-react"

export function ThemeWelcomeModal() {
    const [open, setOpen] = useState(false)
    const { setTheme } = useTheme()

    useEffect(() => {
        // Check if user has already set a preference
        const hasSetPreference = localStorage.getItem("theme-preference-set")
        if (!hasSetPreference) {
            // Small delay to ensure client-side hydration
            const timer = setTimeout(() => setOpen(true), 1000)
            return () => clearTimeout(timer)
        }
    }, [])

    const handleThemeSelect = (theme: "light" | "dark") => {
        setTheme(theme)
        localStorage.setItem("theme-preference-set", "true")
        setOpen(false)
        // Trigger tour after a short delay to allow modal to close smoothly
        setTimeout(() => {
            window.dispatchEvent(new Event('start-tour'))
        }, 500)
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-center text-2xl font-bold">
                        ¡Bienvenido a GeneradorQR.site!
                    </DialogTitle>
                    <DialogDescription className="text-center pt-2">
                        Antes de empezar, ¿cómo prefieres ver la aplicación?
                        <br />
                        Puedes cambiar esto después en la configuración.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex gap-4 justify-center py-6">
                    <Button
                        variant="outline"
                        size="lg"
                        className="flex flex-col gap-2 h-auto py-6 px-8 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-200 transition-all"
                        onClick={() => handleThemeSelect("light")}
                    >
                        <Sun className="h-8 w-8" />
                        <span className="font-semibold">Modo Claro</span>
                    </Button>
                    <Button
                        variant="outline"
                        size="lg"
                        className="flex flex-col gap-2 h-auto py-6 px-8 hover:bg-slate-900 hover:text-slate-50 hover:border-slate-700 transition-all"
                        onClick={() => handleThemeSelect("dark")}
                    >
                        <Moon className="h-8 w-8" />
                        <span className="font-semibold">Modo Oscuro</span>
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
