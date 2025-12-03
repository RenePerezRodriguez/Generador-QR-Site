"use client"

import { useEffect, useState } from "react"

interface DynamicBackgroundProps {
    color: string
}

export function DynamicBackground({ }: DynamicBackgroundProps) {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true)
    }, [])

    if (!mounted) return null

    return (
        <div className="fixed inset-0 -z-10 overflow-hidden bg-gray-50 dark:bg-slate-950 transition-colors duration-1000">
            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-30 dark:opacity-20 pointer-events-none z-10" />

            {/* Living Gradient Blobs */}
            <div className="absolute inset-0 flex items-center justify-center opacity-60 dark:opacity-40">
                <div className="relative w-full max-w-lg">
                    {/* Blob 1 - Purple/Blue */}
                    <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 dark:bg-purple-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-70 animate-blob"></div>

                    {/* Blob 2 - Cyan/Teal */}
                    <div className="absolute top-0 -right-4 w-72 h-72 bg-cyan-300 dark:bg-cyan-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>

                    {/* Blob 3 - Pink/Rose */}
                    <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 dark:bg-pink-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
                </div>
            </div>
        </div>
    )
}
