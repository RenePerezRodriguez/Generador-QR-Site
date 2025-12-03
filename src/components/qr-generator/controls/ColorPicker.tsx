"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { GradientType } from "qr-code-styling"
import { Paintbrush } from "lucide-react"

interface GradientOptions {
    type: GradientType
    rotation?: number
    colorStops: { offset: number; color: string }[]
}

interface ColorPickerProps {
    label: string
    color: string
    gradient?: GradientOptions
    onColorChange: (color: string) => void
    onGradientChange?: (gradient: GradientOptions) => void
    allowGradient?: boolean
}

export default function ColorPicker({
    label,
    color,
    gradient,
    onColorChange,
    onGradientChange,
    allowGradient = true
}: ColorPickerProps) {
    const [mode, setMode] = useState<"solid" | "gradient">(gradient ? "gradient" : "solid")
    const [localColor, setLocalColor] = useState(color)
    const [localGradient, setLocalGradient] = useState<GradientOptions>(gradient || {
        type: "linear",
        rotation: 0,
        colorStops: [{ offset: 0, color: color }, { offset: 1, color: "#000000" }]
    })

    useEffect(() => {
        setLocalColor(color)
    }, [color])

    useEffect(() => {
        if (gradient) setLocalGradient(gradient)
    }, [gradient])

    const handleSolidChange = (newColor: string) => {
        setLocalColor(newColor)
        onColorChange(newColor)
    }

    const handleGradientTypeChange = (type: GradientType) => {
        const newGradient = { ...localGradient, type }
        setLocalGradient(newGradient)
        onGradientChange?.(newGradient)
    }

    const handleGradientRotationChange = (rotation: number) => {
        const newGradient = { ...localGradient, rotation }
        setLocalGradient(newGradient)
        onGradientChange?.(newGradient)
    }

    const handleGradientColorChange = (index: number, newColor: string) => {
        const newStops = [...localGradient.colorStops]
        newStops[index] = { ...newStops[index], color: newColor }
        const newGradient = { ...localGradient, colorStops: newStops }
        setLocalGradient(newGradient)
        onGradientChange?.(newGradient)
    }

    const getPreviewStyle = () => {
        if (mode === "solid") {
            return { backgroundColor: localColor }
        } else {
            const { type, rotation, colorStops } = localGradient
            const stops = colorStops.map(s => `${s.color} ${s.offset * 100}%`).join(", ")
            if (type === "linear") {
                return { backgroundImage: `linear-gradient(${rotation}rad, ${stops})` }
            } else {
                return { backgroundImage: `radial-gradient(circle, ${stops})` }
            }
        }
    }

    return (
        <div className="space-y-2">
            <Label className="text-sm font-medium">{label}</Label>
            <Popover>
                <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal h-10 px-3">
                        <div className="w-6 h-6 rounded-md border shadow-sm mr-2" style={getPreviewStyle()} />
                        <span className="flex-1 truncate">
                            {mode === "solid" ? localColor : `${localGradient.type === "linear" ? "Lineal" : "Radial"} Gradiente`}
                        </span>
                        <Paintbrush className="w-4 h-4 opacity-50 ml-2" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80 p-4">
                    {allowGradient ? (
                        <Tabs value={mode} onValueChange={(v) => setMode(v as "solid" | "gradient")} className="w-full">
                            <TabsList className="grid w-full grid-cols-2 mb-4">
                                <TabsTrigger value="solid">Sólido</TabsTrigger>
                                <TabsTrigger value="gradient">Gradiente</TabsTrigger>
                            </TabsList>

                            <TabsContent value="solid" className="space-y-4">
                                <div className="flex gap-3">
                                    <div className="w-12 h-12 rounded-md border shadow-sm shrink-0 overflow-hidden relative">
                                        <input
                                            type="color"
                                            value={localColor}
                                            onChange={(e) => handleSolidChange(e.target.value)}
                                            className="absolute inset-0 w-[150%] h-[150%] -top-1/4 -left-1/4 cursor-pointer p-0 border-0"
                                        />
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <Label className="text-xs">Hex Color</Label>
                                        <div className="relative">
                                            <span className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground text-xs">#</span>
                                            <Input
                                                value={localColor.replace("#", "")}
                                                onChange={(e) => handleSolidChange(`#${e.target.value}`)}
                                                className="pl-5 h-8 font-mono text-xs uppercase"
                                                maxLength={6}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>

                            <TabsContent value="gradient" className="space-y-4">
                                <div className="space-y-2">
                                    <Label className="text-xs">Tipo</Label>
                                    <Select value={localGradient.type} onValueChange={(v) => handleGradientTypeChange(v as GradientType)}>
                                        <SelectTrigger className="h-8">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="linear">Lineal</SelectItem>
                                            <SelectItem value="radial">Radial</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {localGradient.type === "linear" && (
                                    <div className="space-y-2">
                                        <div className="flex justify-between">
                                            <Label className="text-xs">Rotación</Label>
                                            <span className="text-xs text-muted-foreground">{Math.round((localGradient.rotation || 0) * (180 / Math.PI))}°</span>
                                        </div>
                                        <Slider
                                            value={[localGradient.rotation || 0]}
                                            min={0}
                                            max={2 * Math.PI}
                                            step={0.1}
                                            onValueChange={([val]) => handleGradientRotationChange(val)}
                                        />
                                    </div>
                                )}

                                <div className="space-y-2">
                                    <Label className="text-xs">Colores</Label>
                                    <div className="flex justify-between gap-2">
                                        {localGradient.colorStops.map((stop, index) => (
                                            <div key={index} className="flex-1 space-y-1">
                                                <div className="w-full h-8 rounded-md border shadow-sm overflow-hidden relative">
                                                    <input
                                                        type="color"
                                                        value={stop.color}
                                                        onChange={(e) => handleGradientColorChange(index, e.target.value)}
                                                        className="absolute inset-0 w-[150%] h-[150%] -top-1/4 -left-1/4 cursor-pointer p-0 border-0"
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </TabsContent>
                        </Tabs>
                    ) : (
                        <div className="space-y-4">
                            <div className="flex gap-3">
                                <div className="w-12 h-12 rounded-md border shadow-sm shrink-0 overflow-hidden relative">
                                    <input
                                        type="color"
                                        value={localColor}
                                        onChange={(e) => handleSolidChange(e.target.value)}
                                        className="absolute inset-0 w-[150%] h-[150%] -top-1/4 -left-1/4 cursor-pointer p-0 border-0"
                                    />
                                </div>
                                <div className="flex-1 space-y-1">
                                    <Label className="text-xs">Hex Color</Label>
                                    <div className="relative">
                                        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground text-xs">#</span>
                                        <Input
                                            value={localColor.replace("#", "")}
                                            onChange={(e) => handleSolidChange(`#${e.target.value}`)}
                                            className="pl-5 h-8 font-mono text-xs uppercase"
                                            maxLength={6}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </PopoverContent>
            </Popover>
        </div>
    )
}
