"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { ModeToggle } from "@/components/mode-toggle"
import { LanguageSwitcher } from "@/components/language-switcher"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import QRControls from "@/components/qr-generator/QRControls"
import QRPreview from "@/components/qr-generator/QRPreview"
import QRScanner from "@/components/qr-generator/QRScanner"
import HistoryView from "@/components/HistoryView"
import { DynamicBackground } from "@/components/DynamicBackground"
import { FrameType } from "@/components/qr-generator/QRFrames"
import { Options } from "qr-code-styling"
import { ThemeWelcomeModal } from "@/components/ThemeWelcomeModal"


export default function Home() {
  const t = useTranslations('common')
  const tTabs = useTranslations('tabs')
  const tLegal = useTranslations('legal')

  const [selectedFrame, setSelectedFrame] = useState<FrameType>("none")
  const [frameColor, setFrameColor] = useState<string>("#000000")
  const [customText, setCustomText] = useState<string>("")
  const [backgroundImage, setBackgroundImage] = useState<string>("")
  const [selectedFont, setSelectedFont] = useState<string>("sans")
  const [options, setOptions] = useState<Options>({
    width: 300,
    height: 300,
    type: "svg",
    data: "safesoft.tech",
    image: "",
    dotsOptions: {
      color: "#000000",
      type: "rounded"
    },
    backgroundOptions: {
      color: "#ffffff",
    },
    imageOptions: {
      crossOrigin: "anonymous",
      margin: 10
    }
  })

  const resetOptions = () => {
    setOptions({
      width: 300,
      height: 300,
      type: "svg",
      data: "safesoft.tech",
      image: "",
      dotsOptions: {
        color: "#000000",
        type: "rounded"
      },
      backgroundOptions: {
        color: "#ffffff",
      },
      imageOptions: {
        crossOrigin: "anonymous",
        margin: 10
      }
    })
    setSelectedFrame("none")
    setCustomText("")
    setBackgroundImage("")
    setSelectedFont("sans")
  }

  // Handle Share Target & Protocol Handlers
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      const text = params.get('text')
      const url = params.get('url')
      const title = params.get('title')

      const sharedContent = text || url || title

      if (sharedContent) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setOptions(prev => ({ ...prev, data: sharedContent }))
        // Clean URL
        window.history.replaceState({}, '', window.location.pathname)
      }
    }

    // Handle File Handlers (Launch Queue)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if ('launchQueue' in window && 'files' in (window as any).launchQueue) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).launchQueue.setConsumer(async (launchParams: any) => {
        if (!launchParams.files.length) return

        const fileHandle = launchParams.files[0]
        const file = await fileHandle.getFile()

        // Switch to Scan tab
        const scanTabTrigger = document.querySelector('[value="scan"]') as HTMLElement
        if (scanTabTrigger) scanTabTrigger.click()

        // We need a way to pass this file to QRScanner. 
        // For now, we'll just alert to confirm it works, as passing it to the scanner component 
        // requires refactoring QRScanner to accept an external file prop or context.
        // Ideally, we would set a global state or context here.
        console.log("File opened:", file.name)
      })
    }


  }, [])

  return (
    <main className="min-h-screen transition-colors duration-300 relative overflow-hidden">
      <ThemeWelcomeModal />
      <DynamicBackground color={options.dotsOptions?.color || "#000000"} />

      <div className="absolute top-4 right-4 flex gap-2 z-50">
        <LanguageSwitcher />
        <ModeToggle />
      </div>
      <div className="container mx-auto px-4 py-12 max-w-6xl relative z-10">
        <div className="text-center mb-8 md:mb-12 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700" id="tour-welcome">
          <div className="inline-block px-6 py-3 md:px-8 md:py-4 rounded-full bg-white/30 dark:bg-black/30 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-xl mb-4">
            <h1 className="text-3xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {t('title')}
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('description')}
          </p>
        </div>

        <Tabs defaultValue="generate" className="w-full">
          <div className="flex justify-center mb-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150 fill-mode-both">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="generate" id="generate-tab">{t('generate')}</TabsTrigger>
              <TabsTrigger value="scan" id="scan-tab">{t('scan')}</TabsTrigger>
              <TabsTrigger value="history">{tTabs('my_designs')}</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="generate" className="animate-in fade-in zoom-in-95 duration-500 delay-300 fill-mode-both">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-6">
                <QRControls
                  options={options}
                  setOptions={setOptions}
                  selectedFrame={selectedFrame}
                  setSelectedFrame={setSelectedFrame}
                  frameColor={frameColor}
                  setFrameColor={setFrameColor}
                  customText={customText}
                  setCustomText={setCustomText}
                  backgroundImage={backgroundImage}
                  setBackgroundImage={setBackgroundImage}
                  selectedFont={selectedFont}
                  setSelectedFont={setSelectedFont}
                  resetOptions={resetOptions}
                />
              </div>

              <div className="lg:col-span-5">
                <div className="sticky top-8">
                  <QRPreview
                    options={options}
                    selectedFrame={selectedFrame}
                    frameColor={frameColor}
                    customText={customText}
                    selectedFont={selectedFont}
                    onOptionChange={(newOptions: Partial<Options>) => setOptions(prev => ({ ...prev, ...newOptions }))}
                  />
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="scan" className="animate-in fade-in zoom-in-95 duration-500 fill-mode-both">
            <QRScanner />
          </TabsContent>

          <TabsContent value="history" className="animate-in fade-in zoom-in-95 duration-500 fill-mode-both">
            <HistoryView />
          </TabsContent>
        </Tabs>

        <footer className="mt-20 py-6 text-center text-sm text-muted-foreground border-t border-border/40 backdrop-blur-sm">
          <p>© {new Date().getFullYear()} GeneradorQR.site. {t('footer.rights')}</p>
          <p className="mt-1">
            {t('footer.developed_by')}{" "}
            <a
              href="https://safesoft.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline hover:text-primary/80 transition-colors"
            >
              SafeSoft.tech
            </a>
          </p>
          <div className="mt-4 flex justify-center gap-6 text-xs">
            <Link href="/privacy" className="hover:underline hover:text-foreground transition-colors">
              {tLegal('privacy_policy')}
            </Link>
            <Link href="/terms" className="hover:underline hover:text-foreground transition-colors">
              {tLegal('terms_of_service')}
            </Link>
          </div>
        </footer>
      </div>
    </main>
  )
}
