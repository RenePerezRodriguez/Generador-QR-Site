"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Printer, CreditCard, FileText, Grid } from "lucide-react"
import { jsPDF } from "jspdf"
import { toast } from "sonner"
import { useTranslations } from "next-intl"

interface PrintTemplatesModalProps {
    getQRImage: () => Promise<string | null>
}

type TemplateType = "business-card" | "flyer" | "stickers"

export default function PrintTemplatesModal({ getQRImage }: PrintTemplatesModalProps) {
    const t = useTranslations('print')
    const tCommon = useTranslations('common')
    const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>("business-card")
    const [isGenerating, setIsGenerating] = useState(false)

    const generatePDF = async () => {
        setIsGenerating(true)
        try {
            const qrDataUrl = await getQRImage()
            if (!qrDataUrl) {
                toast.error("Error al generar la imagen del QR")
                return
            }

            const pdf = new jsPDF({
                orientation: selectedTemplate === "business-card" ? "landscape" : "portrait",
                unit: "mm",
                format: "a4"
            })

            if (selectedTemplate === "business-card") {
                const cardWidth = 85
                const cardHeight = 55
                const marginX = 15
                const marginY = 10

                for (let row = 0; row < 5; row++) {
                    for (let col = 0; col < 2; col++) {
                        const x = marginX + (col * (cardWidth + 5))
                        const y = marginY + (row * (cardHeight + 2))

                        pdf.setDrawColor(200, 200, 200)
                        pdf.rect(x, y, cardWidth, cardHeight)

                        pdf.addImage(qrDataUrl, "PNG", x + 55, y + 10, 25, 25)

                        pdf.setFontSize(12)
                        pdf.setFont("helvetica", "bold")
                        pdf.text("Nombre Apellido", x + 5, y + 15)

                        pdf.setFontSize(10)
                        pdf.setFont("helvetica", "normal")
                        pdf.text("Cargo / Título", x + 5, y + 20)

                        pdf.setFontSize(9)
                        pdf.text("Tel: +123 456 7890", x + 5, y + 35)
                        pdf.text("Email: contacto@ejemplo.com", x + 5, y + 40)
                        pdf.text("Web: www.ejemplo.com", x + 5, y + 45)
                    }
                }
                pdf.save("tarjetas-presentacion.pdf")
            } else if (selectedTemplate === "flyer") {
                pdf.setFontSize(24)
                pdf.setFont("helvetica", "bold")
                pdf.text("¡ESCANÉAME!", 105, 40, { align: "center" })

                pdf.addImage(qrDataUrl, "PNG", 55, 60, 100, 100)

                pdf.setFontSize(14)
                pdf.setFont("helvetica", "normal")
                pdf.text("Visita nuestro sitio web para más información.", 105, 180, { align: "center" })

                pdf.setFontSize(10)
                pdf.text("Generado con GeneradorQR.site", 105, 280, { align: "center" })

                pdf.save("flyer-a4.pdf")
            } else if (selectedTemplate === "stickers") {
                const size = 40
                const gap = 5
                const startX = 15
                const startY = 15

                for (let row = 0; row < 6; row++) {
                    for (let col = 0; col < 4; col++) {
                        const x = startX + (col * (size + gap))
                        const y = startY + (row * (size + gap))

                        pdf.setDrawColor(220, 220, 220)
                        pdf.circle(x + size / 2, y + size / 2, size / 2)

                        pdf.addImage(qrDataUrl, "PNG", x + 5, y + 5, size - 10, size - 10)
                    }
                }
                pdf.save("stickers-a4.pdf")
            }

            toast.success("PDF generado correctamente")
        } catch (e) {
            console.error(e)
            toast.error("Error al generar PDF")
        } finally {
            setIsGenerating(false)
        }
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline" className="flex-1 gap-2">
                    <Printer className="w-4 h-4" />
                    {tCommon('print')}
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>{t('title')}</DialogTitle>
                    <DialogDescription>
                        {t('description')}
                    </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-3 gap-4 py-4">
                    <button
                        onClick={() => setSelectedTemplate("business-card")}
                        className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all ${selectedTemplate === "business-card" ? "border-primary bg-primary/5" : "border-muted hover:border-primary/50"}`}
                    >
                        <CreditCard className="w-8 h-8 mb-2" />
                        <span className="text-xs font-medium text-center">{t('business_cards')}</span>
                    </button>

                    <button
                        onClick={() => setSelectedTemplate("flyer")}
                        className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all ${selectedTemplate === "flyer" ? "border-primary bg-primary/5" : "border-muted hover:border-primary/50"}`}
                    >
                        <FileText className="w-8 h-8 mb-2" />
                        <span className="text-xs font-medium text-center">{t('flyer')}</span>
                    </button>

                    <button
                        onClick={() => setSelectedTemplate("stickers")}
                        className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all ${selectedTemplate === "stickers" ? "border-primary bg-primary/5" : "border-muted hover:border-primary/50"}`}
                    >
                        <Grid className="w-8 h-8 mb-2" />
                        <span className="text-xs font-medium text-center">{t('stickers')}</span>
                    </button>
                </div>

                <div className="flex justify-end">
                    <Button onClick={generatePDF} disabled={isGenerating}>
                        {isGenerating ? tCommon('loading') : t('generate_pdf')}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
