import { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Options, DotType, CornerSquareType, CornerDotType } from "qr-code-styling"
import { FrameType } from "../QRFrames"
import { Trash2, Save } from "lucide-react"
import { toast } from "sonner"
import { useTranslations } from "next-intl"
import ColorPicker from "./ColorPicker"

interface QRStyleControlsProps {
    options: Options
    setOptions: (options: Options) => void
    backgroundImage: string
    setBackgroundImage: (image: string) => void
    selectedFrame: FrameType
    setSelectedFrame: (frame: FrameType) => void
    frameColor: string
    setFrameColor: (color: string) => void
    selectedFont: string
    setSelectedFont: (font: string) => void
}

interface SavedStyle {
    id: string
    name: string
    options: Options
    frame: FrameType
    frameColor: string
    font: string
    timestamp: number
}

export default function QRStyleControls({ options, setOptions, backgroundImage, setBackgroundImage, selectedFrame, setSelectedFrame, frameColor, setFrameColor, selectedFont, setSelectedFont }: QRStyleControlsProps) {
    const t = useTranslations('style')
    const tCommon = useTranslations('common')
    const tMyDesigns = useTranslations('my_designs')
    const [savedStyles, setSavedStyles] = useState<SavedStyle[]>([])

    useEffect(() => {
        const saved = localStorage.getItem("qr-saved-styles")
        if (saved) {
            try {
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setSavedStyles(JSON.parse(saved))
            } catch (e) {
                console.error("Error loading saved styles", e)
            }
        }
    }, [])

    const saveStyle = () => {
        const name = window.prompt(tMyDesigns('save_prompt'), `Estilo ${savedStyles.length + 1}`)
        if (!name) return

        const newStyle: SavedStyle = {
            id: crypto.randomUUID(),
            name,
            options: { ...options },
            frame: selectedFrame,
            frameColor,
            font: selectedFont,
            timestamp: Date.now()
        }

        const newStyles = [newStyle, ...savedStyles]
        setSavedStyles(newStyles)
        localStorage.setItem("qr-saved-styles", JSON.stringify(newStyles))
        toast.success(tMyDesigns('saved_success'))
    }

    const loadStyle = (style: SavedStyle) => {
        if (window.confirm(tMyDesigns('load_confirm', { name: style.name }))) {
            setOptions(style.options)
            setSelectedFrame(style.frame)
            setFrameColor(style.frameColor)
            setSelectedFont(style.font)
            toast.success("Estilo cargado")
        }
    }

    const deleteStyle = (id: string) => {
        if (window.confirm(tMyDesigns('delete_confirm'))) {
            const newStyles = savedStyles.filter(s => s.id !== id)
            setSavedStyles(newStyles)
            localStorage.setItem("qr-saved-styles", JSON.stringify(newStyles))
            toast.success("Estilo eliminado")
        }
    }

    const handleColorChange = (color: string, target: "dots" | "background" | "cornersSquare" | "cornersDot" | "frame") => {
        if (target === "frame") {
            setFrameColor(color)
            return
        }
        const newOptions = { ...options }
        if (target === "dots") {
            newOptions.dotsOptions = { ...newOptions.dotsOptions, color, gradient: undefined }
        }
        if (target === "background") {
            newOptions.backgroundOptions = { ...newOptions.backgroundOptions, color, gradient: undefined }
        }
        if (target === "cornersSquare") {
            newOptions.cornersSquareOptions = { ...newOptions.cornersSquareOptions, color, gradient: undefined }
        }
        if (target === "cornersDot") {
            newOptions.cornersDotOptions = { ...newOptions.cornersDotOptions, color, gradient: undefined }
        }
        setOptions(newOptions)
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleGradientChange = (gradient: any, target: "dots" | "background" | "cornersSquare" | "cornersDot") => {
        const newOptions = { ...options }
        if (target === "dots") {
            newOptions.dotsOptions = { ...newOptions.dotsOptions, gradient }
        }
        if (target === "background") {
            newOptions.backgroundOptions = { ...newOptions.backgroundOptions, gradient }
        }
        if (target === "cornersSquare") {
            newOptions.cornersSquareOptions = { ...newOptions.cornersSquareOptions, gradient }
        }
        if (target === "cornersDot") {
            newOptions.cornersDotOptions = { ...newOptions.cornersDotOptions, gradient }
        }
        setOptions(newOptions)
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="space-y-6">

                {/* Saved Styles Section */}
                <div className="space-y-3 p-4 bg-muted/30 rounded-lg border border-border/50">
                    <div className="flex items-center justify-between">
                        <Label className="text-base font-medium">{tCommon('save')} / {tMyDesigns('save_title')}</Label>
                        <Button size="sm" variant="outline" onClick={saveStyle} className="h-8 gap-2">
                            <Save className="w-3 h-3" />
                            {tCommon('save')}
                        </Button>
                    </div>

                    {savedStyles.length > 0 ? (
                        <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto pr-1">
                            {savedStyles.map(style => (
                                <div key={style.id} className="flex items-center justify-between p-2 bg-background rounded border border-border/50 text-sm group">
                                    <button
                                        onClick={() => loadStyle(style)}
                                        className="flex-1 text-left truncate hover:text-primary transition-colors flex items-center gap-2"
                                    >
                                        <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: style.options.dotsOptions?.color || '#000' }} />
                                        {style.name}
                                    </button>
                                    <button
                                        onClick={() => deleteStyle(style.id)}
                                        className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity px-1"
                                    >
                                        <Trash2 className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-xs text-muted-foreground text-center py-2">
                            {tMyDesigns('empty')}
                        </p>
                    )}
                </div>

                {selectedFrame !== "none" && (
                    <div className="space-y-3">
                        <ColorPicker
                            label={t('frame_color')}
                            color={frameColor}
                            onColorChange={(c) => handleColorChange(c, "frame")}
                            allowGradient={false}
                        />
                    </div>
                )}

                <div className="space-y-3">
                    <Label className="text-base font-medium">Fuente del Texto</Label>
                    <Select value={selectedFont} onValueChange={setSelectedFont}>
                        <SelectTrigger className="bg-background/50">
                            <SelectValue placeholder="Seleccionar fuente" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="sans">Sans Serif</SelectItem>
                            <SelectItem value="serif">Serif</SelectItem>
                            <SelectItem value="mono">Monospace</SelectItem>
                            <SelectItem value="cursive">Cursiva</SelectItem>
                            <SelectItem value="fantasy">Fantasía</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-3">
                    <Label className="text-base font-medium">{t('dots_style')}</Label>
                    <div className="grid gap-4">
                        <Select
                            onValueChange={(val) => setOptions({ ...options, dotsOptions: { ...options.dotsOptions, type: val as DotType } })}
                            defaultValue={options.dotsOptions?.type || "square"}
                        >
                            <SelectTrigger className="h-10 bg-background/50">
                                <SelectValue placeholder="Seleccionar forma" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="square">Cuadrado</SelectItem>
                                <SelectItem value="dots">Puntos</SelectItem>
                                <SelectItem value="rounded">Redondeado</SelectItem>
                                <SelectItem value="extra-rounded">Extra Redondeado</SelectItem>
                                <SelectItem value="classy">Classy</SelectItem>
                                <SelectItem value="classy-rounded">Classy Redondeado</SelectItem>
                            </SelectContent>
                        </Select>
                        <ColorPicker
                            label="Color de los Puntos"
                            color={options.dotsOptions?.color || "#000000"}
                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                            gradient={options.dotsOptions?.gradient as any}
                            onColorChange={(c) => handleColorChange(c, "dots")}
                            onGradientChange={(g) => handleGradientChange(g, "dots")}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-3">
                        <Label className="text-base font-medium">{t('corners_square')}</Label>
                        <div className="grid gap-4">
                            <Select
                                onValueChange={(val) => setOptions({ ...options, cornersSquareOptions: { ...options.cornersSquareOptions, type: val as CornerSquareType } })}
                                defaultValue={options.cornersSquareOptions?.type || "square"}
                            >
                                <SelectTrigger className="h-10 bg-background/50">
                                    <SelectValue placeholder="Marco" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="square">Cuadrado</SelectItem>
                                    <SelectItem value="dot">Punto</SelectItem>
                                    <SelectItem value="extra-rounded">Extra Redondeado</SelectItem>
                                </SelectContent>
                            </Select>
                            <ColorPicker
                                label="Color"
                                color={options.cornersSquareOptions?.color || "#000000"}
                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                gradient={options.cornersSquareOptions?.gradient as any}
                                onColorChange={(c) => handleColorChange(c, "cornersSquare")}
                                onGradientChange={(g) => handleGradientChange(g, "cornersSquare")}
                            />
                        </div>
                    </div>
                    <div className="space-y-3">
                        <Label className="text-base font-medium">{t('corners_dot')}</Label>
                        <div className="grid gap-4">
                            <Select
                                onValueChange={(val) => setOptions({ ...options, cornersDotOptions: { ...options.cornersDotOptions, type: val as CornerDotType } })}
                                defaultValue={options.cornersDotOptions?.type || "square"}
                            >
                                <SelectTrigger className="h-10 bg-background/50">
                                    <SelectValue placeholder="Centro" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="square">Cuadrado</SelectItem>
                                    <SelectItem value="dot">Punto</SelectItem>
                                </SelectContent>
                            </Select>
                            <ColorPicker
                                label="Color"
                                color={options.cornersDotOptions?.color || "#000000"}
                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                gradient={options.cornersDotOptions?.gradient as any}
                                onColorChange={(c) => handleColorChange(c, "cornersDot")}
                                onGradientChange={(g) => handleGradientChange(g, "cornersDot")}
                            />
                        </div>
                    </div>
                </div>


                <div className="space-y-3">
                    <Label className="text-base font-medium">{t('background')}</Label>
                    <div className="grid gap-4">
                        <ColorPicker
                            label="Color de Fondo"
                            color={options.backgroundOptions?.color || "#ffffff"}
                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                            gradient={options.backgroundOptions?.gradient as any}
                            onColorChange={(c) => handleColorChange(c, "background")}
                            onGradientChange={(g) => handleGradientChange(g, "background")}
                        />
                        <div className="flex items-center justify-center w-full">
                            <label htmlFor="bg-image-file" className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed rounded-lg cursor-pointer bg-muted/30 hover:bg-muted/50 border-border/50 hover:border-primary/50 transition-colors">
                                <div className="flex flex-col items-center justify-center pt-2 pb-3">
                                    <p className="text-sm text-muted-foreground"><span className="font-semibold">Subir imagen</span></p>
                                </div>
                                <Input
                                    id="bg-image-file"
                                    type="file"
                                    className="hidden"
                                    accept="image/*"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0]
                                        if (file) {
                                            const reader = new FileReader()
                                            reader.onload = () => {
                                                setBackgroundImage(reader.result as string)
                                            }
                                            reader.readAsDataURL(file)
                                        }
                                    }}
                                />
                            </label>
                        </div>
                        {backgroundImage && (
                            <Button variant="destructive" size="sm" onClick={() => setBackgroundImage("")} className="w-full">
                                Quitar Fondo
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
