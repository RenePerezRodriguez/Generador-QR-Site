"use client"

import { useEffect } from "react"
import { useLocale } from "next-intl"
import { toast } from "sonner"
import { useRouter, usePathname } from "next/navigation"

export function LanguageRecommendation() {
    const locale = useLocale()
    const router = useRouter()
    const pathname = usePathname()

    useEffect(() => {
        const checkLanguage = () => {
            // Check if we've already asked the user
            const hasAsked = localStorage.getItem("language-recommendation-seen")
            if (hasAsked) return

            const browserLang = navigator.language.toLowerCase()
            const isEnglishBrowser = browserLang.startsWith("en")
            const isSpanishBrowser = browserLang.startsWith("es")

            if (isEnglishBrowser && locale === "es") {
                toast("We detected your browser is in English", {
                    description: "Would you like to switch to English?",
                    action: {
                        label: "Switch to English",
                        onClick: () => switchLanguage("en")
                    },
                    cancel: {
                        label: "No, thanks",
                        onClick: () => dismiss()
                    },
                    duration: 10000,
                })
            } else if (isSpanishBrowser && locale === "en") {
                toast("Detectamos que tu navegador está en Español", {
                    description: "¿Te gustaría cambiar a Español?",
                    action: {
                        label: "Cambiar a Español",
                        onClick: () => switchLanguage("es")
                    },
                    cancel: {
                        label: "No, gracias",
                        onClick: () => dismiss()
                    },
                    duration: 10000,
                })
            }
        }

        const switchLanguage = (newLocale: string) => {
            localStorage.setItem("language-recommendation-seen", "true")
            const segments = pathname.split('/')
            if (segments.length > 1) {
                segments[1] = newLocale
            } else {
                segments.splice(1, 0, newLocale)
            }
            router.push(segments.join('/'))
        }

        const dismiss = () => {
            localStorage.setItem("language-recommendation-seen", "true")
        }

        // Small delay to not interfere with initial load
        const timer = setTimeout(checkLanguage, 2000)
        return () => clearTimeout(timer)
    }, [locale, pathname, router])

    return null
}
