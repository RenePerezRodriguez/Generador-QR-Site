"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"
import { Options } from "qr-code-styling"
import QRTemplates from "./QRTemplates"
import QRFrames, { FrameType } from "./QRFrames"
import QRHistory from "./QRHistory"
import { useLocalHistory } from "@/hooks/useLocalHistory"
import QRContentInput from "./controls/QRContentInput"
import QRStyleControls from "./controls/QRStyleControls"
import QRLogoControls from "./controls/QRLogoControls"

import { useTranslations } from "next-intl"

interface QRControlsProps {
    options: Options
    setOptions: (options: Options) => void
    selectedFrame: FrameType
    setSelectedFrame: (frame: FrameType) => void
    frameColor: string
    setFrameColor: (color: string) => void
    customText: string
    setCustomText: (text: string) => void
    resetOptions: () => void
    backgroundImage: string
    setBackgroundImage: (image: string) => void
    selectedFont: string
    setSelectedFont: (font: string) => void
}

export default function QRControls({ options, setOptions, selectedFrame, setSelectedFrame, frameColor, setFrameColor, customText, setCustomText, resetOptions, backgroundImage, setBackgroundImage, selectedFont, setSelectedFont }: QRControlsProps) {
    const t = useTranslations('controls')
    const [activeTab, setActiveTab] = useState("content")
    const { history, clearHistory } = useLocalHistory()

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleHistorySelect = (item: any) => {
        setOptions(item.options)
        setSelectedFrame(item.frame)
        setCustomText(item.customText)
        // We might need to pass setQrType down if we want to restore the type selector too, 
        // but for now restoring the data is the most important part.
    }

    const tabs = [
        { id: "content", label: t('tabs.content') },
        { id: "templates", label: t('tabs.templates') },
        { id: "frames", label: t('tabs.frames') },
        { id: "style", label: t('tabs.style') },
        { id: "logo", label: t('tabs.logo') },
        { id: "history", label: t('tabs.history') },
    ]

    return (
        <Card className="w-full shadow-md border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-4 md:p-6">
                <div className="w-full">
                    <div className="w-full mb-6 bg-muted/50 p-1 rounded-lg">
                        <div className="grid grid-cols-3 md:grid-cols-6 w-full gap-1">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={cn(
                                        "flex-1 inline-flex items-center justify-center whitespace-nowrap rounded-md px-2 py-1.5 text-xs md:text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:scale-105 active:scale-95 duration-200",
                                        activeTab === tab.id
                                            ? "bg-background text-foreground shadow-sm"
                                            : "text-muted-foreground hover:bg-background/50 hover:text-foreground"
                                    )}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="min-h-[400px]">
                        {activeTab === "content" && (
                            <QRContentInput
                                options={options}
                                setOptions={setOptions}
                                selectedFrame={selectedFrame}
                                customText={customText}
                            />
                        )}

                        {activeTab === "templates" && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <QRTemplates setOptions={setOptions} currentOptions={options} setFrameColor={setFrameColor} />
                            </div>
                        )}

                        {activeTab === "frames" && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                {["scan-me", "ticket", "badge", "bubble", "cyber", "polaroid", "balloon", "ribbon", "sign", "notebook", "gold-frame", "chat-bubble", "notification", "gift-box", "calendar-date", "confetti"].includes(selectedFrame) && (
                                    <div className="pb-4 border-b border-border/50 animate-in fade-in slide-in-from-top-2 mb-4 space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="frame-text" className="text-sm font-medium mb-2 block">{t('frame_text')}</Label>
                                            <Input
                                                id="frame-text"
                                                placeholder={t('frame_text_placeholder')}
                                                value={customText}
                                                onChange={(e) => setCustomText(e.target.value)}
                                                className="bg-background/50"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-sm font-medium mb-2 block">{t('font')}</Label>
                                            <Select value={selectedFont} onValueChange={setSelectedFont}>
                                                <SelectTrigger className="bg-background/50"><SelectValue /></SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="sans">{t('font_options.sans')}</SelectItem>
                                                    <SelectItem value="serif">{t('font_options.serif')}</SelectItem>
                                                    <SelectItem value="mono">{t('font_options.mono')}</SelectItem>
                                                    <SelectItem value="cursive">{t('font_options.cursive')}</SelectItem>
                                                    <SelectItem value="fantasy">{t('font_options.fantasy')}</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                )}

                                <div className="space-y-4">
                                    <Label className="text-base font-medium">{t('choose_frame')}</Label>

                                    <QRFrames selectedFrame={selectedFrame} setSelectedFrame={setSelectedFrame} />
                                </div>
                            </div>
                        )}

                        {activeTab === "style" && (
                            <QRStyleControls
                                options={options}
                                setOptions={setOptions}
                                backgroundImage={backgroundImage}
                                setBackgroundImage={setBackgroundImage}
                                selectedFrame={selectedFrame}
                                setSelectedFrame={setSelectedFrame}
                                frameColor={frameColor}
                                setFrameColor={setFrameColor}
                                selectedFont={selectedFont}
                                setSelectedFont={setSelectedFont}
                            />
                        )}

                        {activeTab === "logo" && (
                            <QRLogoControls options={options} setOptions={setOptions} />
                        )}

                        {activeTab === "history" && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <QRHistory
                                    history={history}
                                    onSelect={handleHistorySelect}
                                    onClear={clearHistory}
                                />
                            </div>
                        )}

                        <div className="mt-8 pt-6 border-t border-border/50 flex justify-end">
                            <Button
                                variant="ghost"
                                onClick={resetOptions}
                                className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-transform duration-200 hover:scale-105 active:scale-95"
                            >
                                {t('reset_design')}
                            </Button>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
