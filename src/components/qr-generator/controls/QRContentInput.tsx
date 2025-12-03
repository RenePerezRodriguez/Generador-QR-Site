"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Options } from "qr-code-styling"
import { FrameType } from "../QRFrames"
import { useLocalHistory } from "@/hooks/useLocalHistory"
import { AlertCircle } from "lucide-react"

interface QRContentInputProps {
    options: Options
    setOptions: (options: Options) => void
    selectedFrame: FrameType
    customText: string
}

export default function QRContentInput({ options, setOptions, selectedFrame, customText }: QRContentInputProps) {
    const [qrType, setQrType] = useState<string>("url")
    const { addToHistory } = useLocalHistory()
    const [validationError, setValidationError] = useState<string | null>(null)

    // State for specific inputs
    const [wifiData, setWifiData] = useState({ ssid: "", password: "", encryption: "WPA" })
    const [emailData, setEmailData] = useState({ email: "", subject: "", body: "" })
    const [smsData, setSmsData] = useState({ phone: "", message: "" })
    const [vcardData, setVcardData] = useState({ firstName: "", lastName: "", phone: "", email: "", website: "", company: "", job: "", street: "", city: "", zip: "", country: "" })
    const [eventData] = useState({ title: "", location: "", startTime: "", endTime: "", notes: "" })
    const [phoneData, setPhoneData] = useState("")
    const [paymentData, setPaymentData] = useState({ type: "paypal", receiver: "", amount: "", currency: "USD" })
    const [socialData, setSocialData] = useState({ platform: "whatsapp", username: "" })

    const handleDataChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setOptions({ ...options, data: e.target.value })
    }

    const validateInput = () => {
        setValidationError(null)
        switch (qrType) {
            case "url":
                if (!options.data?.startsWith("http://") && !options.data?.startsWith("https://")) {
                    setValidationError("La URL debe comenzar con http:// o https://")
                    return false
                }
                break
            case "email":
                if (!emailData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
                    setValidationError("Ingresa un email válido")
                    return false
                }
                break
            case "phone":
            case "sms":
                const phone = qrType === "phone" ? phoneData : smsData.phone
                if (!phone.match(/^\+?[\d\s-]{8,}$/)) {
                    setValidationError("Ingresa un número de teléfono válido (mínimo 8 dígitos)")
                    return false
                }
                break
            case "wifi":
                if (!wifiData.ssid) {
                    setValidationError("El nombre de la red (SSID) es obligatorio")
                    return false
                }
                break
            case "payment":
                if (!paymentData.receiver) {
                    setValidationError("El destinatario es obligatorio")
                    return false
                }
                if (paymentData.amount && isNaN(Number(paymentData.amount))) {
                    setValidationError("El monto debe ser un número")
                    return false
                }
                break
            case "social":
                if (!socialData.username) {
                    setValidationError("El usuario/número es obligatorio")
                    return false
                }
                break
        }
        return true
    }

    const handleSaveToHistory = () => {
        if (!validateInput()) return

        addToHistory({
            options,
            frame: selectedFrame,
            customText,
            type: qrType
        })
    }

    // Effect to update options.data based on specific inputs
    useEffect(() => {
        let newData = ""
        switch (qrType) {
            case "wifi":
                newData = `WIFI:T:${wifiData.encryption};S:${wifiData.ssid};P:${wifiData.password};;`
                break
            case "email":
                newData = `mailto:${emailData.email}?subject=${encodeURIComponent(emailData.subject)}&body=${encodeURIComponent(emailData.body)}`
                break
            case "sms":
                newData = `SMSTO:${smsData.phone}:${smsData.message}`
                break
            case "phone":
                newData = `tel:${phoneData}`
                break
            case "vcard":
                newData = `BEGIN:VCARD\nVERSION:3.0\nN:${vcardData.lastName};${vcardData.firstName}\nFN:${vcardData.firstName} ${vcardData.lastName}\nORG:${vcardData.company}\nTITLE:${vcardData.job}\nTEL:${vcardData.phone}\nEMAIL:${vcardData.email}\nURL:${vcardData.website}\nADR:;;${vcardData.street};${vcardData.city};;${vcardData.zip};${vcardData.country}\nEND:VCARD`
                break
            case "event":
                newData = `BEGIN:VEVENT\nSUMMARY:${eventData.title}\nLOCATION:${eventData.location}\nDTSTART:${eventData.startTime.replace(/[-:]/g, "")}\nDTEND:${eventData.endTime.replace(/[-:]/g, "")}\nDESCRIPTION:${eventData.notes}\nEND:VEVENT`
                break
            case "payment":
                if (paymentData.type === "paypal") {
                    newData = `https://www.paypal.com/paypalme/${paymentData.receiver}/${paymentData.amount}${paymentData.currency}`
                } else if (paymentData.type === "bitcoin") {
                    newData = `bitcoin:${paymentData.receiver}?amount=${paymentData.amount}`
                }
                break
            case "social":
                if (socialData.platform === "whatsapp") {
                    newData = `https://wa.me/${socialData.username}`
                } else if (socialData.platform === "telegram") {
                    newData = `https://t.me/${socialData.username}`
                } else if (socialData.platform === "instagram") {
                    newData = `https://instagram.com/${socialData.username}`
                } else if (socialData.platform === "twitter") {
                    newData = `https://twitter.com/${socialData.username}`
                }
                break
            default:
                return
        }
        if (newData) {
            setOptions({ ...options, data: newData })
        }
        // Clear validation error when data changes
        setValidationError(null)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [qrType, wifiData, emailData, smsData, phoneData, vcardData, eventData, paymentData, socialData])

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="space-y-3">
                <Label className="text-base font-medium">Tipo de QR</Label>
                <Select value={qrType} onValueChange={setQrType}>
                    <SelectTrigger className="bg-background/50">
                        <SelectValue placeholder="Selecciona un tipo" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="url">Enlace / URL</SelectItem>
                        <SelectItem value="text">Texto Libre</SelectItem>
                        <SelectItem value="wifi">WiFi</SelectItem>
                        <SelectItem value="vcard">Tarjeta de Contacto (VCard)</SelectItem>
                        <SelectItem value="email">Email</SelectItem>
                        <SelectItem value="sms">SMS</SelectItem>
                        <SelectItem value="phone">Teléfono</SelectItem>
                        <SelectItem value="event">Evento</SelectItem>
                        <SelectItem value="payment">Pagos (PayPal/Crypto)</SelectItem>
                        <SelectItem value="social">Redes Sociales</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* Dynamic Inputs based on Type */}
            {(qrType === "url" || qrType === "text") && (
                <div className="space-y-3">
                    <Label htmlFor="url" className="text-base font-medium">
                        {qrType === "url" ? "URL del Sitio Web" : "Texto"}
                    </Label>
                    <Input
                        id="url"
                        placeholder={qrType === "url" ? "https://tu-sitio.com" : "Escribe tu texto aquí"}
                        value={options.data}
                        onChange={handleDataChange}
                        className="h-12 text-lg bg-background/50"
                        suppressHydrationWarning
                    />
                </div>
            )}

            {qrType === "payment" && (
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label>Plataforma</Label>
                        <Select value={paymentData.type} onValueChange={(v) => setPaymentData({ ...paymentData, type: v })}>
                            <SelectTrigger className="bg-background/50"><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="paypal">PayPal</SelectItem>
                                <SelectItem value="bitcoin">Bitcoin</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label>{paymentData.type === "paypal" ? "Usuario (PayPal.Me)" : "Dirección de Billetera"}</Label>
                        <Input value={paymentData.receiver} onChange={(e) => setPaymentData({ ...paymentData, receiver: e.target.value })} className="bg-background/50" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Monto</Label>
                            <Input type="number" value={paymentData.amount} onChange={(e) => setPaymentData({ ...paymentData, amount: e.target.value })} className="bg-background/50" />
                        </div>
                        {paymentData.type === "paypal" && (
                            <div className="space-y-2">
                                <Label>Moneda</Label>
                                <Select value={paymentData.currency} onValueChange={(v) => setPaymentData({ ...paymentData, currency: v })}>
                                    <SelectTrigger className="bg-background/50"><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="USD">USD</SelectItem>
                                        <SelectItem value="EUR">EUR</SelectItem>
                                        <SelectItem value="MXN">MXN</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {qrType === "social" && (
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label>Red Social</Label>
                        <Select value={socialData.platform} onValueChange={(v) => setSocialData({ ...socialData, platform: v })}>
                            <SelectTrigger className="bg-background/50"><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="whatsapp">WhatsApp</SelectItem>
                                <SelectItem value="telegram">Telegram</SelectItem>
                                <SelectItem value="instagram">Instagram</SelectItem>
                                <SelectItem value="twitter">X (Twitter)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label>{socialData.platform === "whatsapp" ? "Número (con código país)" : "Nombre de Usuario"}</Label>
                        <Input value={socialData.username} onChange={(e) => setSocialData({ ...socialData, username: e.target.value })} className="bg-background/50" placeholder={socialData.platform === "whatsapp" ? "52155..." : "usuario"} />
                    </div>
                </div>
            )}

            {qrType === "wifi" && (
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label>Nombre de la Red (SSID)</Label>
                        <Input value={wifiData.ssid} onChange={(e) => setWifiData({ ...wifiData, ssid: e.target.value })} placeholder="MiWiFi" className="bg-background/50" />
                    </div>
                    <div className="space-y-2">
                        <Label>Contraseña</Label>
                        <Input value={wifiData.password} onChange={(e) => setWifiData({ ...wifiData, password: e.target.value })} type="password" placeholder="********" className="bg-background/50" />
                    </div>
                    <div className="space-y-2">
                        <Label>Encriptación</Label>
                        <Select value={wifiData.encryption} onValueChange={(v) => setWifiData({ ...wifiData, encryption: v })}>
                            <SelectTrigger className="bg-background/50"><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="WPA">WPA/WPA2</SelectItem>
                                <SelectItem value="WEP">WEP</SelectItem>
                                <SelectItem value="nopass">Sin Contraseña</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            )}

            {qrType === "email" && (
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label>Email Destino</Label>
                        <Input value={emailData.email} onChange={(e) => setEmailData({ ...emailData, email: e.target.value })} placeholder="contacto@ejemplo.com" className="bg-background/50" />
                    </div>
                    <div className="space-y-2">
                        <Label>Asunto</Label>
                        <Input value={emailData.subject} onChange={(e) => setEmailData({ ...emailData, subject: e.target.value })} placeholder="Consulta" className="bg-background/50" />
                    </div>
                    <div className="space-y-2">
                        <Label>Mensaje</Label>
                        <Input value={emailData.body} onChange={(e) => setEmailData({ ...emailData, body: e.target.value })} placeholder="Hola..." className="bg-background/50" />
                    </div>
                </div>
            )}

            {qrType === "vcard" && (
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2"><Label>Nombre</Label><Input value={vcardData.firstName} onChange={(e) => setVcardData({ ...vcardData, firstName: e.target.value })} className="bg-background/50" /></div>
                    <div className="space-y-2"><Label>Apellido</Label><Input value={vcardData.lastName} onChange={(e) => setVcardData({ ...vcardData, lastName: e.target.value })} className="bg-background/50" /></div>
                    <div className="space-y-2"><Label>Teléfono</Label><Input value={vcardData.phone} onChange={(e) => setVcardData({ ...vcardData, phone: e.target.value })} className="bg-background/50" /></div>
                    <div className="space-y-2"><Label>Email</Label><Input value={vcardData.email} onChange={(e) => setVcardData({ ...vcardData, email: e.target.value })} className="bg-background/50" /></div>
                    <div className="col-span-2 space-y-2"><Label>Empresa</Label><Input value={vcardData.company} onChange={(e) => setVcardData({ ...vcardData, company: e.target.value })} className="bg-background/50" /></div>
                </div>
            )}

            {qrType === "sms" && (
                <div className="space-y-4">
                    <div className="space-y-2"><Label>Teléfono</Label><Input value={smsData.phone} onChange={(e) => setSmsData({ ...smsData, phone: e.target.value })} className="bg-background/50" /></div>
                    <div className="space-y-2"><Label>Mensaje</Label><Input value={smsData.message} onChange={(e) => setSmsData({ ...smsData, message: e.target.value })} className="bg-background/50" /></div>
                </div>
            )}
            {qrType === "phone" && (
                <div className="space-y-4">
                    <div className="space-y-2"><Label>Número de Teléfono</Label><Input value={phoneData} onChange={(e) => setPhoneData(e.target.value)} className="bg-background/50" /></div>
                </div>
            )}

            {validationError && (
                <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg flex items-center gap-2 text-sm text-destructive animate-in fade-in slide-in-from-top-2">
                    <AlertCircle className="w-4 h-4" />
                    {validationError}
                </div>
            )}

            <div className="pt-4">
                <Button onClick={handleSaveToHistory} variant="outline" className="w-full">
                    Guardar en Historial
                </Button>
            </div>
        </div>
    )
}
