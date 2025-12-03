"use client"

import { useLocale } from "next-intl"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Languages } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function LanguageSwitcher() {
    const locale = useLocale()
    const router = useRouter()
    const pathname = usePathname()

    const handleLocaleChange = (newLocale: string) => {
        const segments = pathname.split('/')
        // Ensure we handle the case where pathname starts with /
        if (segments.length > 1) {
            segments[1] = newLocale
        } else {
            // Should not happen in [locale] route but fallback
            segments.splice(1, 0, newLocale)
        }
        router.push(segments.join('/'))
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                    <Languages className="h-[1.2rem] w-[1.2rem]" />
                    <span className="sr-only">Switch language</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => handleLocaleChange('es')} disabled={locale === 'es'}>
                    Español
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleLocaleChange('en')} disabled={locale === 'en'}>
                    English
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
