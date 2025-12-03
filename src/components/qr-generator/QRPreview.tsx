"use client"

import { useEffect, useRef, useState } from "react"
import QRCodeStyling, { Options } from "qr-code-styling"
import { Button } from "@/components/ui/button"
import { toPng, toSvg } from "html-to-image"
import { FrameType } from "./QRFrames"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { jsPDF } from "jspdf"
import PrintTemplatesModal from "./PrintTemplatesModal"
import { useTranslations } from "next-intl"
import { Share2 } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface QRPreviewProps {
    options: Options
    selectedFrame: FrameType
    frameColor: string
    customText: string
    backgroundImage?: string
    selectedFont?: string
    onOptionChange?: (options: Partial<Options>) => void
}

export default function QRPreview({ options, selectedFrame, frameColor, customText, selectedFont = "sans", onOptionChange }: QRPreviewProps) {
    const t = useTranslations('preview')
    const ref = useRef<HTMLDivElement>(null)
    const qrCode = useRef<QRCodeStyling | null>(null)
    const containerRef = useRef<HTMLDivElement>(null)
    const [showWatermark, setShowWatermark] = useState(true)

    useEffect(() => {
        qrCode.current = new QRCodeStyling(options)
        if (ref.current) {
            qrCode.current.append(ref.current)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    useEffect(() => {
        if (!qrCode.current) return
        qrCode.current.update(options)
    }, [options])

    const download = async (ext: "png" | "svg" | "pdf") => {
        if (!containerRef.current) return
        setIsGenerating(true)

        try {
            // 1. Generate base QR image
            const dataUrl = await toPng(containerRef.current, { cacheBust: true, pixelRatio: 3, backgroundColor: 'transparent' })

            // 2. If watermark is enabled, composite it
            let finalDataUrl = dataUrl
            if (showWatermark && ext !== 'svg') { // SVG watermark is harder, skipping for now
                const img = new Image()
                await new Promise((resolve) => {
                    img.onload = resolve
                    img.src = dataUrl
                })

                const canvas = document.createElement('canvas')
                const ctx = canvas.getContext('2d')
                if (ctx) {
                    // Add padding at bottom for watermark
                    const watermarkHeight = 60
                    canvas.width = img.width
                    canvas.height = img.height + watermarkHeight

                    // Draw QR
                    ctx.drawImage(img, 0, 0)

                    // Draw Watermark Background (optional, maybe just text)
                    // ctx.fillStyle = "#ffffff"
                    // ctx.fillRect(0, img.height, canvas.width, watermarkHeight)

                    // Draw Watermark Text
                    ctx.font = 'bold 24px sans-serif'
                    ctx.fillStyle = "#6b7280" // Gray 500 - Notorious but not intrusive
                    ctx.textAlign = 'center'
                    ctx.textBaseline = 'middle'
                    ctx.fillText("Powered by GeneradorQR.site", canvas.width / 2, img.height + (watermarkHeight / 2))

                    finalDataUrl = canvas.toDataURL('image/png')
                }
            }

            if (ext === "pdf") {
                const pdf = new jsPDF({
                    orientation: "portrait",
                    unit: "mm",
                    format: "a4"
                })

                const imgProps = pdf.getImageProperties(finalDataUrl)
                const pdfWidth = pdf.internal.pageSize.getWidth()
                const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width

                // Center vertically
                const y = (pdf.internal.pageSize.getHeight() - pdfHeight) / 2

                pdf.addImage(finalDataUrl, "PNG", 0, y, pdfWidth, pdfHeight)
                pdf.save(`qr-pro-${Date.now()}.pdf`)
            } else if (ext === "svg") {
                // SVG download (no watermark support yet)
                const svgUrl = await toSvg(containerRef.current, { cacheBust: true, backgroundColor: 'transparent' })
                const res = await fetch(svgUrl)
                const blob = await res.blob()
                const url = URL.createObjectURL(blob)
                triggerDownload(url, ext)
            } else {
                // PNG download with watermark
                const res = await fetch(finalDataUrl)
                const blob = await res.blob()
                const url = URL.createObjectURL(blob)
                triggerDownload(url, ext)
            }
        } catch (err) {
            console.error("Error downloading QR:", err)
        } finally {
            setIsGenerating(false)
        }
    }

    const triggerDownload = (url: string, ext: string) => {
        const link = document.createElement("a")
        link.download = `qr-pro-${Date.now()}.${ext}`
        link.href = url
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        setTimeout(() => URL.revokeObjectURL(url), 100)
    }

    const [isGenerating, setIsGenerating] = useState(false)


    const getQRImage = async () => {
        if (!containerRef.current) return null
        try {
            return await toPng(containerRef.current, { cacheBust: true, pixelRatio: 3, backgroundColor: 'transparent' })
        } catch (error) {
            console.error("Error generating QR image for print:", error)
            return null
        }
    }

    const handleShare = async () => {
        if (!containerRef.current) return
        setIsGenerating(true)
        try {
            const dataUrl = await toPng(containerRef.current, { cacheBust: true, pixelRatio: 3, backgroundColor: 'transparent' })
            const blob = await (await fetch(dataUrl)).blob()
            const file = new File([blob], "qr-code.png", { type: "image/png" })

            if (navigator.share) {
                await navigator.share({
                    title: 'Mi Código QR',
                    text: '¡Mira el código QR que generé!',
                    files: [file]
                })
            } else {
                alert("Tu navegador no soporta compartir archivos directamente.")
            }
        } catch (error) {
            console.error("Error sharing:", error)
        } finally {
            setIsGenerating(false)
        }
    }

    const getFrameStyles = (frame: FrameType) => {
        const baseStyles = "flex items-center justify-center"
        switch (frame) {
            case "card":
                return `${baseStyles} bg-white p-6 rounded-xl shadow-sm border border-border/50`
            case "border":
                return `${baseStyles} border-8 p-6 bg-white border-current`
            case "dot-border":
                return `${baseStyles} border-4 border-dashed p-6 bg-white border-current`
            case "scan-me":
                return `${baseStyles} bg-current p-8 pb-14 rounded-xl relative`
            case "ticket":
                return `${baseStyles} bg-white p-8 pb-14 rounded-xl border-2 border-dashed border-current relative`
            case "badge":
                return `${baseStyles} bg-white p-12 pt-14 rounded-full border border-current relative shadow-lg`
            case "tag":
                return `${baseStyles} bg-white p-12 rounded-lg border-4 border-current relative`
            case "cyber":
                return `${baseStyles} bg-black p-6 pb-12 border border-current shadow-[0_0_20px_currentColor] relative mb-8`
            case "polaroid":
                return `${baseStyles} bg-white p-6 pb-24 shadow-xl rotate-1 border border-current`
            case "pin":
                return `${baseStyles} bg-white p-16 rounded-full rounded-br-none border-4 border-current relative mb-6`
            case "ribbon":
                return `${baseStyles} bg-white p-10 border-4 border-double border-current relative mt-6`
            case "sign":
                return `${baseStyles} bg-white p-8 border-4 border-current rounded-lg shadow-[4px_4px_0px_0px_currentColor] mt-8`
            case "notebook":
                return `${baseStyles} bg-white p-8 border-l-[16px] border-current shadow-md`
            case "gold-frame":
                return `${baseStyles} bg-gradient-to-br from-yellow-100 to-yellow-50 p-10 border-4 border-yellow-500 rounded-lg shadow-xl mb-6`
            case "rounded-square":
                return `${baseStyles} border-4 border-current rounded-2xl p-8 bg-white`
            case "thick-bottom":
                return `${baseStyles} border-b-[20px] border-x-4 border-t-4 border-current p-6 bg-white`
            case "offset-border":
                return `${baseStyles} border-2 border-current p-8 bg-white shadow-[12px_12px_0px_0px_currentColor]`
            case "folder":
                return `${baseStyles} bg-white p-10 rounded-lg rounded-tr-none border-4 border-current relative mt-4`
            case "notification":
                return `${baseStyles} bg-white p-8 rounded-2xl shadow-lg border border-current relative`
            case "profile-pic":
                return `${baseStyles} bg-white p-16 rounded-full border-4 border-current relative`
            case "story-ring":
                return `${baseStyles} bg-white p-16 rounded-full border-[4px] border-dashed border-current relative`
            case "stamp":
                return `${baseStyles} bg-white p-8 border-4 border-dotted border-current rotate-[-2deg] shadow-sm`
            case "puzzle-piece":
                return `${baseStyles} bg-white p-10 border-2 border-current relative`
            case "gift-box":
                return `${baseStyles} bg-white p-10 border-4 border-current relative mt-8`
            case "calendar-date":
                return `${baseStyles} bg-white p-8 pt-16 border border-current shadow-md relative rounded-b-xl`
            case "confetti":
                return `${baseStyles} bg-white p-10 border-2 border-dashed border-current relative my-4`
            case "dashed-circle":
                return `${baseStyles} rounded-full border-4 border-dashed border-current p-16 bg-white`
            case "elegant":
                return `${baseStyles} border-4 border-double border-current p-8 bg-white shadow-lg`
            case "phone":
                return `${baseStyles} rounded-[3rem] border-[16px] border-current bg-white p-8 shadow-xl`
            case "laptop":
                return `${baseStyles} border-t-[16px] border-x-[16px] border-b-[24px] border-current rounded-t-2xl bg-white p-8 shadow-2xl`
            case "vintage-tv":
                return `${baseStyles} rounded-[2rem] border-8 border-double border-current bg-white p-10 shadow-inner`
            case "leaf":
                return `${baseStyles} rounded-tr-[4rem] rounded-bl-[4rem] border-4 border-current p-12 bg-white shadow-md`
            case "insta":
                return `${baseStyles} rounded-[3rem] p-6 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 shadow-lg`
            case "neon-box":
                return `${baseStyles} border-2 p-8 bg-black border-current shadow-[0_0_20px_currentColor,inset_0_0_20px_currentColor]`
            case "postcard":
                return `${baseStyles} bg-white p-6 pb-20 shadow-md rotate-2 border-4 border-current`
            default:
                return baseStyles
        }
    }

    const getFontClass = (font: string) => {
        switch (font) {
            case "serif": return "font-serif"
            case "mono": return "font-mono"
            case "cursive": return "font-[cursive]"
            case "fantasy": return "font-[fantasy]"
            default: return "font-sans"
        }
    }

    return (
        <Card className="w-full sticky top-8 shadow-lg border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
            <CardContent className="p-6 flex flex-col items-center justify-center min-h-[400px] space-y-8">
                {/* ... QR Container ... */}
                <div
                    ref={containerRef}
                // ... existing props ...
                >
                    {/* ... existing content ... */}
                    <div
                        className={cn(
                            "transition-all duration-300 relative",
                            getFrameStyles(selectedFrame),
                            getFontClass(selectedFont)
                        )}
                        style={{
                            // ... existing styles ...
                            borderColor: frameColor,
                            color: frameColor,
                            fontFamily: selectedFont === 'serif' ? 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif' :
                                selectedFont === 'mono' ? 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace' :
                                    selectedFont === 'cursive' ? '"Brush Script MT", "Comic Sans MS", "Chalkboard SE", "Comic Neue", cursive' :
                                        selectedFont === 'fantasy' ? '"Copperplate", "Papyrus", "Luminari", "Fantasy", fantasy' :
                                            'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
                        }}
                    >
                        {/* ... existing frame elements ... */}
                        {selectedFrame === "scan-me" && (
                            <div className="absolute bottom-3 left-0 right-0 text-center text-white font-bold text-lg uppercase tracking-wider">
                                {customText || t('scan_me')}
                            </div>
                        )}
                        {/* ... other frames ... */}
                        {selectedFrame === "ticket" && (
                            <>
                                <div className="absolute -left-3 top-1/2 w-6 h-6 bg-background rounded-full" />
                                <div className="absolute -right-3 top-1/2 w-6 h-6 bg-background rounded-full" />
                                <div className="absolute bottom-2 left-0 right-0 text-center text-gray-500 font-mono text-sm">
                                    {customText || t('admit_one')}
                                </div>
                            </>
                        )}
                        {selectedFrame === "badge" && (
                            <div className="absolute top-0 left-0 right-0 h-8 rounded-t-xl flex items-center justify-center" style={{ backgroundColor: frameColor }}>
                                <div className="w-3 h-3 rounded-full bg-white mx-1" />
                                <span className="text-white font-bold text-xs uppercase tracking-widest mx-2">
                                    {customText || t('vip_access')}
                                </span>
                                <div className="w-3 h-3 rounded-full bg-white mx-1" />
                            </div>
                        )}
                        {selectedFrame === "tag" && (
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-2 border-current rounded-full" />
                        )}
                        {selectedFrame === "cyber" && (
                            <>
                                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-current" />
                                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-current" />
                                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-current" />
                                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-current" />
                                <div className="absolute -bottom-8 left-0 right-0 text-center font-mono text-xs tracking-[0.2em] uppercase" style={{ color: frameColor }}>
                                    {customText || t('system_link')}
                                </div>
                            </>
                        )}
                        {selectedFrame === "polaroid" && (
                            <div className="absolute bottom-4 left-0 right-0 text-center font-handwriting text-gray-600 transform -rotate-1">
                                {customText || t('memories')}
                            </div>
                        )}
                        {selectedFrame === "pin" && (
                            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-2xl text-current">
                                📍
                            </div>
                        )}
                        {selectedFrame === "ribbon" && (
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-white px-6 py-1 rounded-full shadow-md text-sm font-bold whitespace-nowrap" style={{ backgroundColor: frameColor }}>
                                {customText || t('special_gift')}
                            </div>
                        )}
                        {selectedFrame === "sign" && (
                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-1 h-8 bg-black" />
                        )}
                        {selectedFrame === "notebook" && (
                            <div className="absolute top-4 bottom-4 left-0 w-8 border-r border-gray-200 flex flex-col justify-evenly items-center">
                                {[...Array(6)].map((_, i) => (
                                    <div key={i} className="w-3 h-3 rounded-full bg-gray-100 border border-gray-300" />
                                ))}
                            </div>
                        )}
                        {selectedFrame === "gold-frame" && (
                            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-600 to-yellow-400 text-white px-6 py-1 rounded shadow-lg text-sm font-serif border border-yellow-200">
                                {customText || t('premium')}
                            </div>
                        )}
                        {selectedFrame === "folder" && (
                            <div className="absolute -top-3 left-0 w-1/3 h-4 bg-inherit border-t-2 border-l-2 border-r-2 border-current rounded-t-lg" style={{ backgroundColor: 'inherit', borderColor: frameColor }} />
                        )}
                        {selectedFrame === "notification" && (
                            <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-sm" style={{ backgroundColor: frameColor }}>
                                1
                            </div>
                        )}
                        {selectedFrame === "gift-box" && (
                            <>
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-full opacity-30 -z-10" style={{ backgroundColor: frameColor }} />
                                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-8 opacity-30 -z-10" style={{ backgroundColor: frameColor }} />
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-3xl">🎀</div>
                            </>
                        )}
                        {selectedFrame === "calendar-date" && (
                            <div className="absolute top-0 left-0 right-0 h-8 rounded-t-lg flex items-center justify-center text-white font-bold text-xs tracking-widest uppercase" style={{ backgroundColor: frameColor }}>
                                {customText || t('event')}
                            </div>
                        )}
                        {selectedFrame === "confetti" && (
                            <>
                                <div className="absolute -top-2 -left-2 text-xl">🎉</div>
                                <div className="absolute -bottom-2 -right-2 text-xl">✨</div>
                            </>
                        )}

                        <div ref={ref} />
                    </div>
                </div>

                <div className="w-full max-w-xs space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">{t('ec_level')}</label>
                    <Select
                        value={options.qrOptions?.errorCorrectionLevel || "M"}
                        onValueChange={(value) => onOptionChange?.({ qrOptions: { ...options.qrOptions, errorCorrectionLevel: value as "L" | "M" | "Q" | "H" } })}
                    >
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="L">{t('ec_low')}</SelectItem>
                            <SelectItem value="M">{t('ec_medium')}</SelectItem>
                            <SelectItem value="Q">{t('ec_quartile')}</SelectItem>
                            <SelectItem value="H">{t('ec_high')}</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="flex items-center space-x-2">
                    <input
                        type="checkbox"
                        id="watermark"
                        checked={showWatermark}
                        onChange={(e) => setShowWatermark(e.target.checked)}
                        className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <label
                        htmlFor="watermark"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                        Incluir &quot;Powered by GeneradorQR.site&quot;
                    </label>
                </div>

                <div className="flex gap-4 w-full max-w-xs flex-wrap justify-center">
                    <Button
                        onClick={() => download("png")}
                        className="flex-1 bg-primary hover:bg-primary/90 min-w-[100px]"
                        disabled={isGenerating}
                    >
                        {isGenerating ? "..." : "PNG"}
                    </Button>
                    <Button
                        onClick={() => download("svg")}
                        variant="outline"
                        className="flex-1 min-w-[80px]"
                        disabled={isGenerating}
                    >
                        SVG
                    </Button>
                    <Button
                        onClick={() => download("pdf")}
                        variant="outline"
                        className="flex-1 min-w-[80px]"
                        disabled={isGenerating}
                    >
                        PDF
                    </Button>
                    <Button
                        onClick={handleShare}
                        variant="outline"
                        className="flex-1 min-w-[80px]"
                        disabled={isGenerating}
                        title={t('share')}
                        id="share-btn"
                    >
                        <Share2 className="w-4 h-4" />
                    </Button>
                    <PrintTemplatesModal getQRImage={getQRImage} />
                </div>
            </CardContent>
        </Card>
    )
}
