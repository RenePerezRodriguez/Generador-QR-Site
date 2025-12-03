"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export type FrameType = "none" | "card" | "polaroid" | "phone" | "scan-me" | "border" | "dot-border" | "laptop" | "ticket" | "badge" | "tag" | "vintage-tv" | "leaf" | "cyber" | "elegant" | "dashed-circle" | "postcard" | "insta" | "neon-box" | "pin" | "ribbon" | "sign" | "notebook" | "gold-frame" | "rounded-square" | "thick-bottom" | "offset-border" | "folder" | "notification" | "profile-pic" | "story-ring" | "stamp" | "puzzle-piece" | "gift-box" | "calendar-date" | "confetti"

interface QRFramesProps {
    selectedFrame: FrameType
    setSelectedFrame: (frame: FrameType) => void
}

type FrameCategory = {
    id: string
    label: string
    frames: { id: FrameType; label: string; previewClass: string }[]
}

const FRAME_CATEGORIES: FrameCategory[] = [
    {
        id: "basic",
        label: "Básicos & Simples",
        frames: [
            { id: "none", label: "Sin Marco", previewClass: "border border-border" },
            { id: "card", label: "Tarjeta", previewClass: "bg-white border shadow-sm p-2 rounded-lg" },
            { id: "border", label: "Borde Simple", previewClass: "border-4 border-current p-1" },
            { id: "dot-border", label: "Punteado", previewClass: "border-4 border-dashed border-current p-1" },
            { id: "dashed-circle", label: "Circular", previewClass: "rounded-full border-4 border-dashed border-current p-2" },
            { id: "elegant", label: "Elegante", previewClass: "border-double border-4 border-current p-1" },
            { id: "rounded-square", label: "Cuadrado Redondo", previewClass: "border-4 border-current rounded-xl p-1" },
            { id: "thick-bottom", label: "Base Gruesa", previewClass: "border-b-8 border-current border-x-2 border-t-2 p-1" },
            { id: "offset-border", label: "Desplazado", previewClass: "border-2 border-current shadow-[4px_4px_0px_0px_currentColor] p-1" },
        ]
    },
    {
        id: "social",
        label: "Redes Sociales & Moderno",
        frames: [
            { id: "scan-me", label: "Scan Me", previewClass: "border-4 border-current relative p-1" },
            { id: "insta", label: "Insta", previewClass: "p-1 rounded-xl bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600" },
            { id: "phone", label: "Teléfono", previewClass: "rounded-[1rem] border-4 border-current bg-gray-100 p-1" },
            { id: "laptop", label: "Laptop", previewClass: "border-t-[8px] border-x-[8px] border-b-[12px] border-current rounded-t-lg p-1" },
            { id: "tag", label: "Etiqueta", previewClass: "bg-blue-100 p-2 rounded-lg border-2 border-blue-400 relative" },
            { id: "folder", label: "Carpeta", previewClass: "bg-green-100 p-2 rounded-lg rounded-tr-none border-2 border-green-500" },
            { id: "notification", label: "Notificación", previewClass: "bg-red-50 border border-red-200 rounded-lg shadow-sm p-1" },
            { id: "profile-pic", label: "Perfil", previewClass: "rounded-full border-4 border-current p-1" },
            { id: "story-ring", label: "Historia", previewClass: "rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 to-purple-600" },
        ]
    },
    {
        id: "creative",
        label: "Creativos & Divertidos",
        frames: [
            { id: "polaroid", label: "Polaroid", previewClass: "pb-4 pt-1 px-1 bg-white shadow-md border" },
            { id: "ticket", label: "Ticket", previewClass: "bg-white border-2 border-dashed border-gray-400 p-1 relative" },
            { id: "postcard", label: "Postal", previewClass: "bg-white p-1 shadow-md rotate-2 border-2 border-white" },
            { id: "notebook", label: "Cuaderno", previewClass: "bg-white border-l-4 border-l-gray-300 border-y border-r border-gray-200 p-1" },
            { id: "vintage-tv", label: "TV Retro", previewClass: "bg-gray-800 p-1 rounded-lg border-4 border-gray-600" },
            { id: "cyber", label: "Cyber", previewClass: "bg-black border-2 border-cyan-400 p-1 shadow-[0_0_5px_#22d3ee]" },
            { id: "neon-box", label: "Neón", previewClass: "border-2 border-pink-500 shadow-[0_0_5px_#ec4899] p-1 bg-black" },
            { id: "stamp", label: "Sello", previewClass: "border-4 border-dotted border-red-500 p-1 rotate-[-5deg]" },
            { id: "puzzle-piece", label: "Puzzle", previewClass: "bg-yellow-100 border-2 border-yellow-400 p-1 relative" },
        ]
    },
    {
        id: "events",
        label: "Eventos & Celebraciones",
        frames: [
            { id: "badge", label: "Insignia", previewClass: "bg-yellow-100 border-4 border-yellow-500 rounded-full p-1" },
            { id: "ribbon", label: "Cinta", previewClass: "bg-white border-2 border-purple-400 p-1 relative" },
            { id: "pin", label: "Ubicación", previewClass: "bg-red-100 rounded-full rounded-br-none border-2 border-red-400 p-1" },
            { id: "sign", label: "Cartel", previewClass: "bg-amber-100 border-4 border-amber-800 rounded-lg p-1" },
            { id: "gold-frame", label: "Dorado", previewClass: "border-4 border-yellow-600 bg-yellow-50 p-1 shadow-sm" },
            { id: "leaf", label: "Hoja", previewClass: "bg-green-50 rounded-tr-[1rem] rounded-bl-[1rem] border-2 border-green-500 p-1" },
            { id: "gift-box", label: "Regalo", previewClass: "border-4 border-red-500 bg-white p-1 relative" },
            { id: "calendar-date", label: "Fecha", previewClass: "border-t-4 border-red-500 border-x border-b border-gray-300 bg-white p-1" },
            { id: "confetti", label: "Confeti", previewClass: "border-2 border-dashed border-indigo-400 bg-indigo-50 p-1" },
        ]
    }
]

export default function QRFrames({ selectedFrame, setSelectedFrame }: QRFramesProps) {
    return (
        <Accordion type="single" collapsible defaultValue="basic" className="w-full">
            {FRAME_CATEGORIES.map((category) => (
                <AccordionItem key={category.id} value={category.id}>
                    <AccordionTrigger className="text-sm font-medium hover:no-underline px-1">
                        {category.label}
                    </AccordionTrigger>
                    <AccordionContent>
                        <div className="grid grid-cols-3 gap-3 p-1">
                            {category.frames.map((frame) => (
                                <Button
                                    key={frame.id}
                                    variant="outline"
                                    className={cn(
                                        "h-auto py-4 flex flex-col gap-3 hover:border-primary hover:bg-accent/50 transition-all",
                                        selectedFrame === frame.id && "border-primary bg-accent/50 ring-2 ring-primary/20"
                                    )}
                                    onClick={() => setSelectedFrame(frame.id)}
                                >
                                    <div className={cn("w-12 h-12 flex items-center justify-center", frame.previewClass)}>
                                        <div className="w-6 h-6 bg-foreground/20 rounded-sm" />
                                    </div>
                                    <span className="text-xs font-medium">{frame.label}</span>
                                </Button>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
    )
}
