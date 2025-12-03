"use client"

import { useEffect, useState, useRef } from "react"
import { Html5Qrcode } from "html5-qrcode"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Copy, ExternalLink, RefreshCw, Camera } from "lucide-react"
import { useTranslations } from "next-intl"
import { toast } from "sonner"

export default function QRScanner() {
    const t = useTranslations('scanner')
    const [scanResult, setScanResult] = useState<string | null>(null)
    const [isScanning, setIsScanning] = useState(false)
    const scannerRef = useRef<Html5Qrcode | null>(null)

    useEffect(() => {
        // Cleanup function to stop scanner when component unmounts
        return () => {
            if (scannerRef.current && scannerRef.current.isScanning) {
                scannerRef.current.stop().catch(console.warn)
            }
        }
    }, [])

    const startScanning = async () => {
        try {
            const devices = await Html5Qrcode.getCameras()
            if (devices && devices.length) {
                if (!scannerRef.current) {
                    scannerRef.current = new Html5Qrcode("reader", {
                        verbose: false,
                        experimentalFeatures: {
                            useBarCodeDetectorIfSupported: true
                        }
                    })
                }

                await scannerRef.current.start(
                    { facingMode: "environment" },
                    {
                        fps: 15, // Increased FPS for faster scanning
                        qrbox: { width: 300, height: 300 }, // Larger scan area
                        aspectRatio: 1.0
                    },
                    (decodedText) => {
                        setScanResult(decodedText)
                        stopScanning()
                        toast.success(t('success_scan'))
                    },
                    () => {
                        // ignore errors per frame
                    }
                )
                setIsScanning(true)
            } else {
                toast.error(t('no_camera'))
            }
        } catch (err) {
            console.error("Error starting scanner", err)
            toast.error(t('camera_error'))
        }
    }

    const stopScanning = async () => {
        if (scannerRef.current && isScanning) {
            try {
                await scannerRef.current.stop()
                setIsScanning(false)
            } catch (err) {
                console.warn("Failed to stop scanner", err)
            }
        }
    }

    const copyToClipboard = () => {
        if (scanResult) {
            navigator.clipboard.writeText(scanResult)
            toast.success(t('copied'))
        }
    }

    const handleReset = () => {
        setScanResult(null)
        startScanning()
    }

    return (
        <Card className="w-full max-w-md mx-auto shadow-lg">
            <CardContent className="p-6 space-y-6">
                <div className="relative w-full aspect-square bg-muted rounded-xl overflow-hidden border-2 border-dashed border-muted-foreground/20 flex flex-col items-center justify-center">
                    {!isScanning && !scanResult && (
                        <div className="text-center p-6 space-y-4">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                                <Camera className="w-8 h-8 text-primary" />
                            </div>
                            <div className="space-y-2">
                                <h3 className="font-semibold text-lg">{t('camera_permission')}</h3>
                                <p className="text-sm text-muted-foreground max-w-[200px] mx-auto">
                                    {t('camera_description')}
                                </p>
                            </div>
                            <Button onClick={startScanning} size="lg" className="w-full">
                                {t('start_camera')}
                            </Button>
                        </div>
                    )}

                    <div id="reader" className="w-full h-full" />

                    {isScanning && (
                        <div className="absolute inset-0 pointer-events-none border-[30px] border-black/50">
                            <div className="w-full h-full border-2 border-primary/50 relative">
                                <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-primary -mt-1 -ml-1"></div>
                                <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-primary -mt-1 -mr-1"></div>
                                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-primary -mb-1 -ml-1"></div>
                                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-primary -mb-1 -mr-1"></div>
                            </div>
                        </div>
                    )}
                </div>

                {scanResult && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                        <div className="p-4 bg-primary/5 rounded-lg break-all border border-primary/10">
                            <p className="text-xs font-medium text-primary mb-1 uppercase tracking-wider">{t('result')}</p>
                            <p className="text-lg font-medium">{scanResult}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <Button onClick={copyToClipboard} variant="outline" className="w-full">
                                <Copy className="w-4 h-4 mr-2" />
                                {t('copy')}
                            </Button>
                            {scanResult.startsWith("http") && (
                                <Button className="w-full" onClick={() => window.open(scanResult, "_blank")}>
                                    <ExternalLink className="w-4 h-4 mr-2" />
                                    {t('open')}
                                </Button>
                            )}
                        </div>
                        <Button variant="ghost" onClick={handleReset} className="w-full text-muted-foreground hover:text-foreground">
                            <RefreshCw className="w-4 h-4 mr-2" />
                            {t('scan_another')}
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
