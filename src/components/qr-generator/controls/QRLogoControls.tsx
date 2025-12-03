import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Options } from "qr-code-styling"
import { extractColorsFromImage } from "@/utils/colorUtils"
import { toast } from "sonner"

interface QRLogoControlsProps {
    options: Options
    setOptions: (options: Options) => void
}

export default function QRLogoControls({ options, setOptions }: QRLogoControlsProps) {
    const [extractedColors, setExtractedColors] = useState<string[]>([])

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            // 1. Read file for QR logo
            const reader = new FileReader()
            reader.onload = () => {
                setOptions({
                    ...options,
                    image: reader.result as string,
                    imageOptions: { ...options.imageOptions, hideBackgroundDots: true, imageSize: 0.4, margin: 10 }
                })
            }
            reader.readAsDataURL(file)

            // 2. Extract colors
            try {
                const colors = await extractColorsFromImage(file)
                setExtractedColors(colors)
                if (colors.length > 0) {
                    toast.success("¡Colores extraídos de tu logo!", {
                        description: "Haz clic en ellos para aplicarlos al QR."
                    })
                }
            } catch (error) {
                console.error("Error extracting colors:", error)
                toast.error("No pudimos extraer los colores del logo.")
            }
        }
    }

    const applyColor = (color: string) => {
        setOptions({
            ...options,
            dotsOptions: { ...options.dotsOptions, color: color },
            backgroundOptions: { ...options.backgroundOptions, color: "#ffffff" } // Reset background to white for contrast
        })
        toast.success("Color aplicado")
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="space-y-3">
                <Label className="text-base font-medium">Subir Logo</Label>
                <div className="flex items-center justify-center w-full">
                    <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted/30 hover:bg-muted/50 border-border/50 hover:border-primary/50 transition-colors">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <svg className="w-8 h-8 mb-2 text-muted-foreground" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                            </svg>
                            <p className="text-sm text-muted-foreground"><span className="font-semibold">Click para subir</span> o arrastra</p>
                            <p className="text-xs text-muted-foreground">PNG, JPG (MAX. 2MB)</p>
                        </div>
                        <Input
                            id="dropzone-file"
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={handleFileChange}
                        />
                    </label>
                </div>
            </div>

            {/* Smart Palette UI */}
            {extractedColors.length > 0 && (
                <div className="space-y-3 animate-in fade-in zoom-in-95 duration-300">
                    <Label className="text-sm font-medium flex items-center gap-2">
                        🎨 Smart Palette <span className="text-xs text-muted-foreground font-normal">(Colores detectados)</span>
                    </Label>
                    <div className="flex gap-2 flex-wrap">
                        {extractedColors.map((color, index) => (
                            <button
                                key={index}
                                onClick={() => applyColor(color)}
                                className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 shadow-sm hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                                style={{ backgroundColor: color }}
                                title={`Aplicar ${color}`}
                            />
                        ))}
                    </div>
                </div>
            )}

            <div className="space-y-4">
                <div className="flex justify-between">
                    <Label>Tamaño del Logo</Label>
                    <span className="text-xs text-muted-foreground">{Math.round((options.imageOptions?.imageSize || 0.4) * 100)}%</span>
                </div>
                <Slider
                    defaultValue={[0.4]}
                    max={1}
                    step={0.05}
                    value={[options.imageOptions?.imageSize || 0.4]}
                    onValueChange={(val) => setOptions({
                        ...options,
                        imageOptions: { ...options.imageOptions, imageSize: val[0] }
                    })}
                    className="py-4"
                />
                <Button
                    variant="destructive"
                    onClick={() => {
                        setOptions({ ...options, image: undefined })
                        setExtractedColors([])
                    }}
                    className="w-full"
                >
                    Eliminar Logo
                </Button>
            </div>
        </div>
    )
}
