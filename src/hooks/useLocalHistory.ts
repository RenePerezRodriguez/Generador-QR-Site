"use client"

import { useState, useEffect } from "react"
import { Options } from "qr-code-styling"
import { FrameType } from "@/components/qr-generator/QRFrames"

export type HistoryItem = {
    id: string
    timestamp: number
    options: Options
    frame: FrameType
    customText: string
    type: string // 'url', 'wifi', etc.
}

const MAX_HISTORY_ITEMS = 10
const STORAGE_KEY = "qr-generator-history"

export function useLocalHistory() {
    const [history, setHistory] = useState<HistoryItem[]>([])

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored) {
            try {
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setHistory(JSON.parse(stored))
            } catch (e) {
                console.error("Failed to parse history", e)
            }
        }
    }, [])

    const addToHistory = (item: Omit<HistoryItem, "id" | "timestamp">) => {
        const newItem: HistoryItem = {
            ...item,
            id: Date.now().toString(36) + Math.random().toString(36).substring(2),
            timestamp: Date.now(),
        }

        setHistory((prev) => {
            const newHistory = [newItem, ...prev].slice(0, MAX_HISTORY_ITEMS)
            localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory))
            return newHistory
        })
    }

    const clearHistory = () => {
        setHistory([])
        localStorage.removeItem(STORAGE_KEY)
    }

    const loadFromHistory = (item: HistoryItem) => {
        return item
    }

    return { history, addToHistory, clearHistory, loadFromHistory }
}
