"use client"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "../ui/scroll-area"
import { HistoryItem } from "@/hooks/useLocalHistory"
import { Clock, Trash2, ArrowRight } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { es, enUS } from "date-fns/locale"
import { useTranslations, useLocale } from "next-intl"

interface QRHistoryProps {
    history: HistoryItem[]
    onSelect: (item: HistoryItem) => void
    onClear: () => void
}

export default function QRHistory({ history, onSelect, onClear }: QRHistoryProps) {
    const t = useTranslations('history')
    const locale = useLocale()
    const dateLocale = locale === 'es' ? es : enUS

    if (history.length === 0) {
        return (
            <div className="text-center py-8 text-muted-foreground">
                <Clock className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>{t('empty')}</p>
            </div>
        )
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h3 className="text-sm font-medium text-muted-foreground">{t('recent')} ({history.length})</h3>
                <Button variant="ghost" size="sm" onClick={onClear} className="text-xs text-red-500 hover:text-red-600 hover:bg-red-50">
                    <Trash2 className="w-3 h-3 mr-1" />
                    {t('clear')}
                </Button>
            </div>
            <ScrollArea className="h-[300px] pr-4">
                <div className="space-y-3">
                    {history.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors cursor-pointer group"
                            onClick={() => onSelect(item)}
                        >
                            <div className="space-y-1 overflow-hidden">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-bold uppercase bg-primary/10 text-primary px-1.5 py-0.5 rounded">
                                        {item.type || "QR"}
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                        {formatDistanceToNow(item.timestamp, { addSuffix: true, locale: dateLocale })}
                                    </span>
                                </div>
                                <p className="text-sm font-medium truncate max-w-[200px]">
                                    {item.options.data || t('no_data')}
                                </p>
                            </div>
                            <Button size="icon" variant="ghost" className="opacity-0 group-hover:opacity-100 transition-opacity">
                                <ArrowRight className="w-4 h-4" />
                            </Button>
                        </div>
                    ))}
                </div>
            </ScrollArea>
        </div>
    )
}

