"use client"

import * as React from "react"
import { Moon, Sun, HelpCircle, Download } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"

export function ModeToggle() {
    const { setTheme, theme } = useTheme()

    return (
        <div className="flex items-center gap-2">
            <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                    alert("Para instalar, abre el menú de tu navegador y selecciona 'Instalar aplicación'.")
                }}
                title="Instalar App"
                className="rounded-full hidden md:flex"
                id="install-btn"
            >
                <Download className="h-[1.2rem] w-[1.2rem]" />
            </Button>
            <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                    window.dispatchEvent(new Event('start-tour'))
                }}
                title="Ayuda / Tour"
                className="rounded-full"
            >
                <HelpCircle className="h-[1.2rem] w-[1.2rem]" />
            </Button>
            <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                className="rounded-full"
                id="theme-toggle"
            >
                <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
            </Button>
        </div>
    )
}
