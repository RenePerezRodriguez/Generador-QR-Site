"use client"

import { useQRHistory, HistoryItem } from "@/hooks/useQRHistory"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Trash2, ExternalLink, Copy } from "lucide-react"
import { toast } from "sonner"
import { useTranslations } from "next-intl"

interface HistoryListProps {
    items: HistoryItem[]
    onCopy: (text: string) => void
    onDelete: (id: string) => void
}

const HistoryList = ({ items, onCopy, onDelete, emptyText }: HistoryListProps & { emptyText: string }) => (
    <div className="space-y-4">
        {items.length === 0 && (
            <p className="text-center text-muted-foreground py-8">{emptyText}</p>
        )}
        {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg bg-card hover:bg-accent/50 transition-colors">
                <div className="space-y-1 overflow-hidden">
                    <p className="font-medium truncate max-w-[200px] md:max-w-md">{item.data}</p>
                    <p className="text-xs text-muted-foreground">
                        {new Date(item.timestamp).toLocaleString()}
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button size="icon" variant="ghost" onClick={() => onCopy(item.data)}>
                        <Copy className="h-4 w-4" />
                    </Button>
                    {item.data.startsWith("http") && (
                        <Button size="icon" variant="ghost" onClick={() => window.open(item.data, "_blank")}>
                            <ExternalLink className="h-4 w-4" />
                        </Button>
                    )}
                    <Button size="icon" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => onDelete(item.id)}>
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        ))}
    </div>
)

export default function HistoryView() {
    const t = useTranslations('history')
    const tCommon = useTranslations('common')
    const { history, deleteItem, clearHistory } = useQRHistory()

    const generated = history.filter(h => h.type === "generated")
    const scanned = history.filter(h => h.type === "scanned")

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text)
        toast.success(tCommon('copied') || "Copiado")
    }

    return (
        <Card className="w-full">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>{t('recent')}</CardTitle>
                {history.length > 0 && (
                    <Button variant="destructive" size="sm" onClick={clearHistory}>
                        {t('delete_all')}
                    </Button>
                )}
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="generated">
                    <TabsList className="grid w-full grid-cols-2 mb-4">
                        <TabsTrigger value="generated">{t('generated')}</TabsTrigger>
                        <TabsTrigger value="scanned">{t('scanned')}</TabsTrigger>
                    </TabsList>
                    <TabsContent value="generated">
                        <HistoryList items={generated} onCopy={copyToClipboard} onDelete={deleteItem} emptyText={t('empty')} />
                    </TabsContent>
                    <TabsContent value="scanned">
                        <HistoryList items={scanned} onCopy={copyToClipboard} onDelete={deleteItem} emptyText={t('empty')} />
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    )
}
