"use client"

import { useState, useEffect } from "react"
import { Options } from "qr-code-styling"

export interface HistoryItem {
    id: string
    type: "generated" | "scanned"
    data: string
    timestamp: number
    options?: Options // Only for generated
}

export function useQRHistory() {
    const [history, setHistory] = useState<HistoryItem[]>([])

    useEffect(() => {
        const saved = localStorage.getItem("qr-history")
        if (saved) {
            try {
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setHistory(JSON.parse(saved))
            } catch (e) {
                console.error("Failed to parse history", e)
            }
        }
    }, [])

    const saveToHistory = (item: Omit<HistoryItem, "id" | "timestamp">) => {
        const newItem: HistoryItem = {
            ...item,
            id: crypto.randomUUID(),
            timestamp: Date.now(),
        }

        const updated = [newItem, ...history].slice(0, 50) // Keep last 50
        setHistory(updated)
        localStorage.setItem("qr-history", JSON.stringify(updated))
    }

    const clearHistory = () => {
        setHistory([])
        localStorage.removeItem("qr-history")
    }

    const deleteItem = (id: string) => {
        const updated = history.filter(item => item.id !== id)
        setHistory(updated)
        localStorage.setItem("qr-history", JSON.stringify(updated))
    }

    return { history, saveToHistory, clearHistory, deleteItem }
}
