"use client"

import { Button } from "@/components/ui/button"
import { Options } from "qr-code-styling"
import { cn } from "@/lib/utils"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

interface QRTemplatesProps {
    setOptions: (options: Options) => void
    currentOptions: Options
    setFrameColor: (color: string) => void
}

type TemplateCategory = {
    id: string
    label: string
    templates: {
        name: string
        options: Partial<Options>
        gradient: string
        frameColor: string
    }[]
}

const TEMPLATE_CATEGORIES: TemplateCategory[] = [
    {
        id: "social",
        label: "Redes Sociales",
        templates: [
            {
                name: "Instagram",
                gradient: "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
                frameColor: "#d62976",
                options: {
                    dotsOptions: { color: "#d62976", type: "classy-rounded" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#962fbf", type: "extra-rounded" },
                    cornersDotOptions: { color: "#4f5bd5", type: "dot" }
                }
            },
            {
                name: "Facebook",
                gradient: "linear-gradient(to right, #1877f2, #0056b3)",
                frameColor: "#1877f2",
                options: {
                    dotsOptions: { color: "#1877f2", type: "rounded" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#1877f2", type: "extra-rounded" },
                    cornersDotOptions: { color: "#1877f2", type: "dot" }
                }
            },
            {
                name: "WhatsApp",
                gradient: "linear-gradient(to right, #25D366, #128C7E)",
                frameColor: "#128C7E",
                options: {
                    dotsOptions: { color: "#25D366", type: "dots" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#128C7E", type: "dot" },
                    cornersDotOptions: { color: "#075E54", type: "dot" }
                }
            },
            {
                name: "LinkedIn",
                gradient: "linear-gradient(to right, #0077b5, #00a0dc)",
                frameColor: "#0077b5",
                options: {
                    dotsOptions: { color: "#0077b5", type: "square" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#0077b5", type: "square" },
                    cornersDotOptions: { color: "#0077b5", type: "square" }
                }
            },
            {
                name: "Twitter / X",
                gradient: "linear-gradient(to right, #000000, #333333)",
                frameColor: "#000000",
                options: {
                    dotsOptions: { color: "#000000", type: "classy" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#000000", type: "extra-rounded" },
                    cornersDotOptions: { color: "#000000", type: "dot" }
                }
            },
            {
                name: "YouTube",
                gradient: "linear-gradient(to right, #FF0000, #cc0000)",
                frameColor: "#FF0000",
                options: {
                    dotsOptions: { color: "#FF0000", type: "rounded" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#FF0000", type: "extra-rounded" },
                    cornersDotOptions: { color: "#cc0000", type: "dot" }
                }
            },
            {
                name: "TikTok",
                gradient: "linear-gradient(to right, #00f2ea, #ff0050)",
                frameColor: "#ff0050",
                options: {
                    dotsOptions: { color: "#000000", type: "classy" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#ff0050", type: "extra-rounded" },
                    cornersDotOptions: { color: "#00f2ea", type: "dot" }
                }
            },
            {
                name: "Snapchat",
                gradient: "linear-gradient(to right, #FFFC00, #F5F5F5)",
                frameColor: "#000000",
                options: {
                    dotsOptions: { color: "#000000", type: "dots" },
                    backgroundOptions: { color: "#FFFC00" },
                    cornersSquareOptions: { color: "#000000", type: "extra-rounded" },
                    cornersDotOptions: { color: "#ffffff", type: "dot" }
                }
            },
            {
                name: "Twitch",
                gradient: "linear-gradient(to right, #6441a5, #2a0845)",
                frameColor: "#6441a5",
                options: {
                    dotsOptions: { color: "#6441a5", type: "square" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#2a0845", type: "extra-rounded" },
                    cornersDotOptions: { color: "#6441a5", type: "dot" }
                }
            },
            {
                name: "Discord",
                gradient: "linear-gradient(to right, #7289da, #4e5d94)",
                frameColor: "#7289da",
                options: {
                    dotsOptions: { color: "#7289da", type: "rounded" },
                    backgroundOptions: { color: "#36393f" },
                    cornersSquareOptions: { color: "#7289da", type: "extra-rounded" },
                    cornersDotOptions: { color: "#ffffff", type: "dot" }
                }
            }
        ]
    },
    {
        id: "business",
        label: "Negocios & Corporativo",
        templates: [
            {
                name: "Corporate Blue",
                gradient: "linear-gradient(to right, #0f2027, #203a43, #2c5364)",
                frameColor: "#203a43",
                options: {
                    dotsOptions: { color: "#2c5364", type: "square" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#203a43", type: "square" },
                    cornersDotOptions: { color: "#0f2027", type: "square" }
                }
            },
            {
                name: "Gold Luxury",
                gradient: "linear-gradient(to right, #bf953f, #fcf6ba, #b38728, #fbf5b7, #aa771c)",
                frameColor: "#aa771c",
                options: {
                    dotsOptions: { color: "#b38728", type: "classy" },
                    backgroundOptions: { color: "#1a1a1a" },
                    cornersSquareOptions: { color: "#aa771c", type: "extra-rounded" },
                    cornersDotOptions: { color: "#fbf5b7", type: "dot" }
                }
            },
            {
                name: "Real Estate",
                gradient: "linear-gradient(to right, #11998e, #38ef7d)",
                frameColor: "#11998e",
                options: {
                    dotsOptions: { color: "#11998e", type: "rounded" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#38ef7d", type: "extra-rounded" },
                    cornersDotOptions: { color: "#11998e", type: "dot" }
                }
            },
            {
                name: "Restaurant",
                gradient: "linear-gradient(to right, #c31432, #240b36)",
                frameColor: "#c31432",
                options: {
                    dotsOptions: { color: "#c31432", type: "classy-rounded" },
                    backgroundOptions: { color: "#fff5f5" },
                    cornersSquareOptions: { color: "#240b36", type: "extra-rounded" },
                    cornersDotOptions: { color: "#c31432", type: "dot" }
                }
            },
            {
                name: "Eco Friendly",
                gradient: "linear-gradient(to right, #56ab2f, #a8e063)",
                frameColor: "#56ab2f",
                options: {
                    dotsOptions: { color: "#56ab2f", type: "rounded" },
                    backgroundOptions: { color: "#f0fff4" },
                    cornersSquareOptions: { color: "#56ab2f", type: "extra-rounded" },
                    cornersDotOptions: { color: "#a8e063", type: "dot" }
                }
            },
            {
                name: "Finance",
                gradient: "linear-gradient(to right, #134E5E, #71B280)",
                frameColor: "#134E5E",
                options: {
                    dotsOptions: { color: "#134E5E", type: "square" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#71B280", type: "square" },
                    cornersDotOptions: { color: "#134E5E", type: "square" }
                }
            },
            {
                name: "Law Firm",
                gradient: "linear-gradient(to right, #232526, #414345)",
                frameColor: "#232526",
                options: {
                    dotsOptions: { color: "#232526", type: "classy" },
                    backgroundOptions: { color: "#f5f5f5" },
                    cornersSquareOptions: { color: "#414345", type: "square" },
                    cornersDotOptions: { color: "#232526", type: "square" }
                }
            },
            {
                name: "Tech Startup",
                gradient: "linear-gradient(to right, #FF416C, #FF4B2B)",
                frameColor: "#FF4B2B",
                options: {
                    dotsOptions: { color: "#FF416C", type: "dots" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#FF4B2B", type: "extra-rounded" },
                    cornersDotOptions: { color: "#FF416C", type: "dot" }
                }
            },
            {
                name: "Gold Card",
                gradient: "linear-gradient(to right, #c0c0aa, #1cefff)",
                frameColor: "#c0c0aa",
                options: {
                    dotsOptions: { color: "#c0c0aa", type: "classy" },
                    backgroundOptions: { color: "#000000" },
                    cornersSquareOptions: { color: "#1cefff", type: "extra-rounded" },
                    cornersDotOptions: { color: "#c0c0aa", type: "dot" }
                }
            },
            {
                name: "Silver Tech",
                gradient: "linear-gradient(to right, #ada996, #f2f2f2, #dbdbdb, #eaeaea)",
                frameColor: "#ada996",
                options: {
                    dotsOptions: { color: "#ada996", type: "square" },
                    backgroundOptions: { color: "#2b32b2" },
                    cornersSquareOptions: { color: "#eaeaea", type: "square" },
                    cornersDotOptions: { color: "#ada996", type: "square" }
                }
            }
        ]
    },
    {
        id: "events",
        label: "Eventos & Celebraciones",
        templates: [
            {
                name: "Wedding Elegant",
                gradient: "linear-gradient(to right, #e0c3fc, #8ec5fc)",
                frameColor: "#8ec5fc",
                options: {
                    dotsOptions: { color: "#8ec5fc", type: "classy" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#e0c3fc", type: "extra-rounded" },
                    cornersDotOptions: { color: "#8ec5fc", type: "dot" }
                }
            },
            {
                name: "Party Neon",
                gradient: "linear-gradient(to right, #f12711, #f5af19)",
                frameColor: "#f12711",
                options: {
                    dotsOptions: { color: "#f12711", type: "dots" },
                    backgroundOptions: { color: "#111111" },
                    cornersSquareOptions: { color: "#f5af19", type: "extra-rounded" },
                    cornersDotOptions: { color: "#f12711", type: "dot" }
                }
            },
            {
                name: "Valentine",
                gradient: "linear-gradient(to right, #ff9a9e, #fecfef)",
                frameColor: "#ff9a9e",
                options: {
                    dotsOptions: { color: "#ff9a9e", type: "classy-rounded" },
                    backgroundOptions: { color: "#fff0f5" },
                    cornersSquareOptions: { color: "#ff9a9e", type: "extra-rounded" },
                    cornersDotOptions: { color: "#fecfef", type: "dot" }
                }
            },
            {
                name: "Conference",
                gradient: "linear-gradient(to right, #2c3e50, #4ca1af)",
                frameColor: "#2c3e50",
                options: {
                    dotsOptions: { color: "#2c3e50", type: "square" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#4ca1af", type: "square" },
                    cornersDotOptions: { color: "#2c3e50", type: "square" }
                }
            },
            {
                name: "Birthday",
                gradient: "linear-gradient(to right, #FF512F, #DD2476)",
                frameColor: "#FF512F",
                options: {
                    dotsOptions: { color: "#FF512F", type: "dots" },
                    backgroundOptions: { color: "#fff5e6" },
                    cornersSquareOptions: { color: "#DD2476", type: "extra-rounded" },
                    cornersDotOptions: { color: "#FF512F", type: "dot" }
                }
            },
            {
                name: "Halloween",
                gradient: "linear-gradient(to right, #ff9966, #ff5e62)",
                frameColor: "#ff5e62",
                options: {
                    dotsOptions: { color: "#000000", type: "classy" },
                    backgroundOptions: { color: "#ff9966" },
                    cornersSquareOptions: { color: "#000000", type: "extra-rounded" },
                    cornersDotOptions: { color: "#000000", type: "dot" }
                }
            },
            {
                name: "Christmas",
                gradient: "linear-gradient(to right, #D31027, #EA384D)",
                frameColor: "#D31027",
                options: {
                    dotsOptions: { color: "#D31027", type: "rounded" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#228B22", type: "extra-rounded" },
                    cornersDotOptions: { color: "#D31027", type: "dot" }
                }
            },
            {
                name: "New Year",
                gradient: "linear-gradient(to right, #ECE9E6, #FFFFFF)",
                frameColor: "#D4AF37",
                options: {
                    dotsOptions: { color: "#D4AF37", type: "classy" },
                    backgroundOptions: { color: "#000000" },
                    cornersSquareOptions: { color: "#C0C0C0", type: "extra-rounded" },
                    cornersDotOptions: { color: "#D4AF37", type: "dot" }
                }
            },
            {
                name: "Summer Vibes",
                gradient: "linear-gradient(to right, #ffecd2, #fcb69f)",
                frameColor: "#fcb69f",
                options: {
                    dotsOptions: { color: "#fcb69f", type: "rounded" },
                    backgroundOptions: { color: "#fff9f0" },
                    cornersSquareOptions: { color: "#ffecd2", type: "extra-rounded" },
                    cornersDotOptions: { color: "#fcb69f", type: "dot" }
                }
            },
            {
                name: "Night Club",
                gradient: "linear-gradient(to right, #24c6dc, #514a9d)",
                frameColor: "#514a9d",
                options: {
                    dotsOptions: { color: "#24c6dc", type: "dots" },
                    backgroundOptions: { color: "#000000" },
                    cornersSquareOptions: { color: "#514a9d", type: "extra-rounded" },
                    cornersDotOptions: { color: "#24c6dc", type: "dot" }
                }
            }
        ]
    },
    {
        id: "modern",
        label: "Moderno & Tech",
        templates: [
            {
                name: "Tech Blue",
                gradient: "linear-gradient(135deg, #00f260 0%, #0575e6 100%)",
                frameColor: "#0575e6",
                options: {
                    dotsOptions: { color: "#0575e6", type: "dots" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#00f260", type: "extra-rounded" },
                    cornersDotOptions: { color: "#0575e6", type: "dot" }
                }
            },
            {
                name: "Neon Cyber",
                gradient: "linear-gradient(to right, #f857a6, #ff5858)",
                frameColor: "#f857a6",
                options: {
                    dotsOptions: { color: "#ff5858", type: "square" },
                    backgroundOptions: { color: "#1a1a1a" },
                    cornersSquareOptions: { color: "#f857a6", type: "square" },
                    cornersDotOptions: { color: "#ff5858", type: "square" }
                }
            },
            {
                name: "Dark Mode",
                gradient: "linear-gradient(to right, #434343 0%, #000000 100%)",
                frameColor: "#ffffff",
                options: {
                    dotsOptions: { color: "#ffffff", type: "rounded" },
                    backgroundOptions: { color: "#000000" },
                    cornersSquareOptions: { color: "#ffffff", type: "extra-rounded" },
                    cornersDotOptions: { color: "#ffffff", type: "dot" }
                }
            },
            {
                name: "Purple Haze",
                gradient: "linear-gradient(to right, #833ab4, #fd1d1d, #fcb045)",
                frameColor: "#833ab4",
                options: {
                    dotsOptions: { color: "#833ab4", type: "dots" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#fd1d1d", type: "extra-rounded" },
                    cornersDotOptions: { color: "#fcb045", type: "dot" }
                }
            },
            {
                name: "Minimalist Dark",
                gradient: "linear-gradient(to right, #232526, #414345)",
                frameColor: "#414345",
                options: {
                    dotsOptions: { color: "#414345", type: "square" },
                    backgroundOptions: { color: "#000000" },
                    cornersSquareOptions: { color: "#ffffff", type: "square" },
                    cornersDotOptions: { color: "#414345", type: "square" }
                }
            },
            {
                name: "Glitch",
                gradient: "linear-gradient(to right, #00F260, #0575E6)",
                frameColor: "#00F260",
                options: {
                    dotsOptions: { color: "#00F260", type: "dots" },
                    backgroundOptions: { color: "#0575E6" },
                    cornersSquareOptions: { color: "#ffffff", type: "extra-rounded" },
                    cornersDotOptions: { color: "#00F260", type: "dot" }
                }
            },
            {
                name: "Holographic",
                gradient: "linear-gradient(to right, #E0EAFC, #CFDEF3)",
                frameColor: "#00B4DB",
                options: {
                    dotsOptions: { color: "#CFDEF3", type: "rounded" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#E0EAFC", type: "extra-rounded" },
                    cornersDotOptions: { color: "#CFDEF3", type: "dot" }
                }
            },
            {
                name: "Cyberpunk",
                gradient: "linear-gradient(to right, #000000, #434343)",
                frameColor: "#000000",
                options: {
                    dotsOptions: { color: "#000000", type: "square" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#000000", type: "square" },
                    cornersDotOptions: { color: "#000000", type: "square" }
                }
            },
            {
                name: "Suave",
                gradient: "linear-gradient(to right, #8e9eab, #eef2f3)",
                frameColor: "#4a5568",
                options: {
                    dotsOptions: { color: "#4a5568", type: "rounded" },
                    backgroundOptions: { color: "#f7fafc" },
                    cornersSquareOptions: { color: "#2d3748", type: "extra-rounded" },
                    cornersDotOptions: { color: "#4a5568", type: "dot" }
                }
            },
            {
                name: "Minimal",
                gradient: "linear-gradient(to right, #D3CCE3, #E9E4F0)",
                frameColor: "#555555",
                options: {
                    dotsOptions: { color: "#555555", type: "dots" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#333333", type: "extra-rounded" },
                    cornersDotOptions: { color: "#555555", type: "dot" }
                }
            },
            {
                name: "Monochrome",
                gradient: "linear-gradient(to right, #2C3E50, #4CA1AF)",
                frameColor: "#2C3E50",
                options: {
                    dotsOptions: { color: "#2C3E50", type: "square" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#4CA1AF", type: "square" },
                    cornersDotOptions: { color: "#2C3E50", type: "square" }
                }
            },
            {
                name: "Sepia",
                gradient: "linear-gradient(to right, #704214, #D2B48C)",
                frameColor: "#704214",
                options: {
                    dotsOptions: { color: "#704214", type: "rounded" },
                    backgroundOptions: { color: "#F4E4BC" },
                    cornersSquareOptions: { color: "#8B4513", type: "extra-rounded" },
                    cornersDotOptions: { color: "#704214", type: "dot" }
                }
            },
            {
                name: "Blueprint",
                gradient: "linear-gradient(to right, #0052D4, #4364F7, #6FB1FC)",
                frameColor: "#0052D4",
                options: {
                    dotsOptions: { color: "#ffffff", type: "square" },
                    backgroundOptions: { color: "#0052D4" },
                    cornersSquareOptions: { color: "#ffffff", type: "square" },
                    cornersDotOptions: { color: "#ffffff", type: "square" }
                }
            },
            {
                name: "Newspaper",
                gradient: "linear-gradient(to right, #757F9A, #D7DDE8)",
                frameColor: "#000000",
                options: {
                    dotsOptions: { color: "#000000", type: "dots" },
                    backgroundOptions: { color: "#D7DDE8" },
                    cornersSquareOptions: { color: "#000000", type: "extra-rounded" },
                    cornersDotOptions: { color: "#000000", type: "dot" }
                }
            },
            {
                name: "Vintage",
                gradient: "linear-gradient(to right, #DE6262, #FFB88C)",
                frameColor: "#DE6262",
                options: {
                    dotsOptions: { color: "#DE6262", type: "classy" },
                    backgroundOptions: { color: "#FFF5EE" },
                    cornersSquareOptions: { color: "#FFB88C", type: "extra-rounded" },
                    cornersDotOptions: { color: "#DE6262", type: "dot" }
                }
            },
            {
                name: "Vintage Paper",
                gradient: "linear-gradient(to right, #eb3349, #f45c43)",
                frameColor: "#8b4513",
                options: {
                    dotsOptions: { color: "#8b4513", type: "classy" },
                    backgroundOptions: { color: "#fdf5e6" },
                    cornersSquareOptions: { color: "#a0522d", type: "extra-rounded" },
                    cornersDotOptions: { color: "#8b4513", type: "dot" }
                }
            },
            {
                name: "Steel",
                gradient: "linear-gradient(to right, #232526, #414345)",
                frameColor: "#778899",
                options: {
                    dotsOptions: { color: "#2f4f4f", type: "square" },
                    backgroundOptions: { color: "#dcdcdc" },
                    cornersSquareOptions: { color: "#708090", type: "square" },
                    cornersDotOptions: { color: "#2f4f4f", type: "square" }
                }
            }
        ]
    },
    {
        id: "creative",
        label: "Creativo & Gamer",
        templates: [
            {
                name: "Retro Gamer",
                gradient: "linear-gradient(to right, #00c6ff, #0072ff)",
                frameColor: "#00c6ff",
                options: {
                    dotsOptions: { color: "#0072ff", type: "square" },
                    backgroundOptions: { color: "#000000" },
                    cornersSquareOptions: { color: "#00c6ff", type: "square" },
                    cornersDotOptions: { color: "#00c6ff", type: "square" }
                }
            },
            {
                name: "Artistic Splash",
                gradient: "linear-gradient(to right, #ff00cc, #333399)",
                frameColor: "#ff00cc",
                options: {
                    dotsOptions: { color: "#333399", type: "classy" },
                    backgroundOptions: { color: "#fff0f5" },
                    cornersSquareOptions: { color: "#ff00cc", type: "extra-rounded" },
                    cornersDotOptions: { color: "#333399", type: "dot" }
                }
            },
            {
                name: "Sunset Vibes",
                gradient: "linear-gradient(to right, #ff512f, #dd2476)",
                frameColor: "#ff512f",
                options: {
                    dotsOptions: { color: "#dd2476", type: "rounded" },
                    backgroundOptions: { color: "#fff5e6" },
                    cornersSquareOptions: { color: "#ff512f", type: "extra-rounded" },
                    cornersDotOptions: { color: "#dd2476", type: "dot" }
                }
            },
            {
                name: "Abstract",
                gradient: "linear-gradient(to right, #DA22FF, #9733EE)",
                frameColor: "#9733EE",
                options: {
                    dotsOptions: { color: "#DA22FF", type: "dots" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#9733EE", type: "extra-rounded" },
                    cornersDotOptions: { color: "#DA22FF", type: "dot" }
                }
            },
            {
                name: "Graffiti",
                gradient: "linear-gradient(to right, #FF416C, #FF4B2B)",
                frameColor: "#FF416C",
                options: {
                    dotsOptions: { color: "#000000", type: "square" },
                    backgroundOptions: { color: "#FF416C" },
                    cornersSquareOptions: { color: "#000000", type: "square" },
                    cornersDotOptions: { color: "#ffffff", type: "square" }
                }
            },
            {
                name: "Pop Art",
                gradient: "linear-gradient(to right, #FDC830, #F37335)",
                frameColor: "#F37335",
                options: {
                    dotsOptions: { color: "#F37335", type: "dots" },
                    backgroundOptions: { color: "#FFFFFF" },
                    cornersSquareOptions: { color: "#FDC830", type: "extra-rounded" },
                    cornersDotOptions: { color: "#F37335", type: "dot" }
                }
            },
            {
                name: "Watercolor",
                gradient: "linear-gradient(to right, #1FA2FF, #12D8FA, #A6FFCB)",
                frameColor: "#1FA2FF",
                options: {
                    dotsOptions: { color: "#1FA2FF", type: "rounded" },
                    backgroundOptions: { color: "#F0F8FF" },
                    cornersSquareOptions: { color: "#12D8FA", type: "extra-rounded" },
                    cornersDotOptions: { color: "#A6FFCB", type: "dot" }
                }
            },
            {
                name: "Sketch",
                gradient: "linear-gradient(to right, #232526, #414345)",
                frameColor: "#232526",
                options: {
                    dotsOptions: { color: "#414345", type: "classy" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#232526", type: "square" },
                    cornersDotOptions: { color: "#414345", type: "dot" }
                }
            },
            {
                name: "Rainbow",
                gradient: "linear-gradient(to right, #00c6ff, #0072ff)",
                frameColor: "#ff0000",
                options: {
                    dotsOptions: { color: "#ff0000", type: "dots" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#00ff00", type: "extra-rounded" },
                    cornersDotOptions: { color: "#0000ff", type: "dot" }
                }
            },
            {
                name: "Galaxy",
                gradient: "linear-gradient(to right, #654ea3, #eaafc8)",
                frameColor: "#654ea3",
                options: {
                    dotsOptions: { color: "#eaafc8", type: "rounded" },
                    backgroundOptions: { color: "#1a1a2e" },
                    cornersSquareOptions: { color: "#654ea3", type: "extra-rounded" },
                    cornersDotOptions: { color: "#eaafc8", type: "dot" }
                }
            }
        ]
    },
    {
        id: "gastronomy",
        label: "Gastronomía",
        templates: [
            {
                name: "Pizza Lover",
                gradient: "linear-gradient(to right, #ff9966, #ff5e62)",
                frameColor: "#ff5722",
                options: {
                    dotsOptions: { color: "#d32f2f", type: "rounded" },
                    backgroundOptions: { color: "#fff3e0" },
                    cornersSquareOptions: { color: "#ff5722", type: "extra-rounded" },
                    cornersDotOptions: { color: "#d32f2f", type: "dot" }
                }
            },
            {
                name: "Coffee Break",
                gradient: "linear-gradient(to right, #3e2b1d, #6f4e37)",
                frameColor: "#6f4e37",
                options: {
                    dotsOptions: { color: "#3e2b1d", type: "classy" },
                    backgroundOptions: { color: "#f5deb3" },
                    cornersSquareOptions: { color: "#6f4e37", type: "square" },
                    cornersDotOptions: { color: "#3e2b1d", type: "square" }
                }
            },
            {
                name: "Sushi Time",
                gradient: "linear-gradient(to right, #11998e, #38ef7d)",
                frameColor: "#2e7d32",
                options: {
                    dotsOptions: { color: "#2e7d32", type: "rounded" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#1b5e20", type: "extra-rounded" },
                    cornersDotOptions: { color: "#ff5252", type: "dot" }
                }
            },
            {
                name: "Burger King",
                gradient: "linear-gradient(to right, #f2994a, #f2c94c)",
                frameColor: "#e65100",
                options: {
                    dotsOptions: { color: "#e65100", type: "dots" },
                    backgroundOptions: { color: "#fff8e1" },
                    cornersSquareOptions: { color: "#ff6f00", type: "extra-rounded" },
                    cornersDotOptions: { color: "#bf360c", type: "dot" }
                }
            },
            {
                name: "Ice Cream",
                gradient: "linear-gradient(to right, #FF9A9E, #FECFEF)",
                frameColor: "#FF9A9E",
                options: {
                    dotsOptions: { color: "#FF9A9E", type: "rounded" },
                    backgroundOptions: { color: "#FFF0F5" },
                    cornersSquareOptions: { color: "#FECFEF", type: "extra-rounded" },
                    cornersDotOptions: { color: "#FF9A9E", type: "dot" }
                }
            },
            {
                name: "Bakery",
                gradient: "linear-gradient(to right, #D7DDE8, #757F9A)",
                frameColor: "#8B4513",
                options: {
                    dotsOptions: { color: "#8B4513", type: "classy" },
                    backgroundOptions: { color: "#FFF8DC" },
                    cornersSquareOptions: { color: "#D2691E", type: "extra-rounded" },
                    cornersDotOptions: { color: "#8B4513", type: "dot" }
                }
            },
            {
                name: "Healthy",
                gradient: "linear-gradient(to right, #56AB2F, #A8E063)",
                frameColor: "#56AB2F",
                options: {
                    dotsOptions: { color: "#56AB2F", type: "dots" },
                    backgroundOptions: { color: "#F0FFF4" },
                    cornersSquareOptions: { color: "#A8E063", type: "extra-rounded" },
                    cornersDotOptions: { color: "#56AB2F", type: "dot" }
                }
            },
            {
                name: "Cocktail",
                gradient: "linear-gradient(to right, #F12711, #F5AF19)",
                frameColor: "#F12711",
                options: {
                    dotsOptions: { color: "#F12711", type: "classy" },
                    backgroundOptions: { color: "#111111" },
                    cornersSquareOptions: { color: "#F5AF19", type: "extra-rounded" },
                    cornersDotOptions: { color: "#F12711", type: "dot" }
                }
            },
            {
                name: "Wine & Dine",
                gradient: "linear-gradient(to right, #870000, #190a05)",
                frameColor: "#870000",
                options: {
                    dotsOptions: { color: "#870000", type: "classy" },
                    backgroundOptions: { color: "#f5f5f5" },
                    cornersSquareOptions: { color: "#190a05", type: "extra-rounded" },
                    cornersDotOptions: { color: "#870000", type: "dot" }
                }
            },
            {
                name: "Fresh Food",
                gradient: "linear-gradient(to right, #56ab2f, #a8e063)",
                frameColor: "#56ab2f",
                options: {
                    dotsOptions: { color: "#56ab2f", type: "rounded" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#a8e063", type: "extra-rounded" },
                    cornersDotOptions: { color: "#56ab2f", type: "dot" }
                }
            }
        ]
    },
    {
        id: "services",
        label: "Servicios",
        templates: [
            {
                name: "Barber Shop",
                gradient: "linear-gradient(to right, #000000, #434343)",
                frameColor: "#000000",
                options: {
                    dotsOptions: { color: "#000000", type: "classy" },
                    backgroundOptions: { color: "#f5f5f5" },
                    cornersSquareOptions: { color: "#d32f2f", type: "extra-rounded" },
                    cornersDotOptions: { color: "#1976d2", type: "dot" }
                }
            },
            {
                name: "Gym Power",
                gradient: "linear-gradient(to right, #200122, #6f0000)",
                frameColor: "#b71c1c",
                options: {
                    dotsOptions: { color: "#000000", type: "square" },
                    backgroundOptions: { color: "#ffebee" },
                    cornersSquareOptions: { color: "#b71c1c", type: "square" },
                    cornersDotOptions: { color: "#000000", type: "square" }
                }
            },
            {
                name: "Spa Relax",
                gradient: "linear-gradient(to right, #a18cd1, #fbc2eb)",
                frameColor: "#8e24aa",
                options: {
                    dotsOptions: { color: "#8e24aa", type: "rounded" },
                    backgroundOptions: { color: "#f3e5f5" },
                    cornersSquareOptions: { color: "#ba68c8", type: "extra-rounded" },
                    cornersDotOptions: { color: "#8e24aa", type: "dot" }
                }
            },
            {
                name: "Mecánico",
                gradient: "linear-gradient(to right, #304352, #d7d2cc)",
                frameColor: "#37474f",
                options: {
                    dotsOptions: { color: "#37474f", type: "square" },
                    backgroundOptions: { color: "#eceff1" },
                    cornersSquareOptions: { color: "#263238", type: "square" },
                    cornersDotOptions: { color: "#ff6f00", type: "square" }
                }
            },
            {
                name: "Cleaning",
                gradient: "linear-gradient(to right, #2980B9, #6DD5FA, #FFFFFF)",
                frameColor: "#2980B9",
                options: {
                    dotsOptions: { color: "#2980B9", type: "rounded" },
                    backgroundOptions: { color: "#F0F8FF" },
                    cornersSquareOptions: { color: "#6DD5FA", type: "extra-rounded" },
                    cornersDotOptions: { color: "#2980B9", type: "dot" }
                }
            },
            {
                name: "Delivery",
                gradient: "linear-gradient(to right, #FF416C, #FF4B2B)",
                frameColor: "#FF416C",
                options: {
                    dotsOptions: { color: "#FF416C", type: "dots" },
                    backgroundOptions: { color: "#FFFFFF" },
                    cornersSquareOptions: { color: "#FF4B2B", type: "extra-rounded" },
                    cornersDotOptions: { color: "#FF416C", type: "dot" }
                }
            },
            {
                name: "Education",
                gradient: "linear-gradient(to right, #1A2980, #26D0CE)",
                frameColor: "#1A2980",
                options: {
                    dotsOptions: { color: "#1A2980", type: "classy" },
                    backgroundOptions: { color: "#FFFFFF" },
                    cornersSquareOptions: { color: "#26D0CE", type: "extra-rounded" },
                    cornersDotOptions: { color: "#1A2980", type: "dot" }
                }
            },
            {
                name: "Medical",
                gradient: "linear-gradient(to right, #EB3349, #F45C43)",
                frameColor: "#EB3349",
                options: {
                    dotsOptions: { color: "#EB3349", type: "rounded" },
                    backgroundOptions: { color: "#FFFFFF" },
                    cornersSquareOptions: { color: "#F45C43", type: "extra-rounded" },
                    cornersDotOptions: { color: "#EB3349", type: "dot" }
                }
            },
            {
                name: "Medical Care",
                gradient: "linear-gradient(to right, #2193b0, #6dd5fa)",
                frameColor: "#2193b0",
                options: {
                    dotsOptions: { color: "#2193b0", type: "rounded" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#6dd5fa", type: "extra-rounded" },
                    cornersDotOptions: { color: "#2193b0", type: "dot" }
                }
            },
            {
                name: "Construction",
                gradient: "linear-gradient(to right, #fceabb, #f8b500)",
                frameColor: "#f8b500",
                options: {
                    dotsOptions: { color: "#000000", type: "square" },
                    backgroundOptions: { color: "#fceabb" },
                    cornersSquareOptions: { color: "#000000", type: "square" },
                    cornersDotOptions: { color: "#f8b500", type: "square" }
                }
            }
        ]
    },
    {
        id: "personal",
        label: "Personal & Hobby",
        templates: [
            {
                name: "Music Vibe",
                gradient: "linear-gradient(to right, #cc2b5e, #753a88)",
                frameColor: "#4a148c",
                options: {
                    dotsOptions: { color: "#4a148c", type: "dots" },
                    backgroundOptions: { color: "#f3e5f5" },
                    cornersSquareOptions: { color: "#880e4f", type: "extra-rounded" },
                    cornersDotOptions: { color: "#4a148c", type: "dot" }
                }
            },
            {
                name: "Gamer Pro",
                gradient: "linear-gradient(to right, #0f0c29, #302b63, #24243e)",
                frameColor: "#6200ea",
                options: {
                    dotsOptions: { color: "#311b92", type: "square" },
                    backgroundOptions: { color: "#ede7f6" },
                    cornersSquareOptions: { color: "#6200ea", type: "square" },
                    cornersDotOptions: { color: "#00e5ff", type: "square" }
                }
            },
            {
                name: "Pet Lover",
                gradient: "linear-gradient(to right, #f7971e, #ffd200)",
                frameColor: "#ff6f00",
                options: {
                    dotsOptions: { color: "#e65100", type: "rounded" },
                    backgroundOptions: { color: "#fff3e0" },
                    cornersSquareOptions: { color: "#ff6f00", type: "extra-rounded" },
                    cornersDotOptions: { color: "#e65100", type: "dot" }
                }
            },
            {
                name: "Travel",
                gradient: "linear-gradient(to right, #00B4DB, #0083B0)",
                frameColor: "#0083B0",
                options: {
                    dotsOptions: { color: "#0083B0", type: "dots" },
                    backgroundOptions: { color: "#E0F7FA" },
                    cornersSquareOptions: { color: "#00B4DB", type: "extra-rounded" },
                    cornersDotOptions: { color: "#0083B0", type: "dot" }
                }
            },
            {
                name: "Fitness",
                gradient: "linear-gradient(to right, #F12711, #F5AF19)",
                frameColor: "#F12711",
                options: {
                    dotsOptions: { color: "#F12711", type: "square" },
                    backgroundOptions: { color: "#FFFFFF" },
                    cornersSquareOptions: { color: "#F5AF19", type: "extra-rounded" },
                    cornersDotOptions: { color: "#F12711", type: "dot" }
                }
            },
            {
                name: "Reading",
                gradient: "linear-gradient(to right, #3E5151, #DECBA4)",
                frameColor: "#3E5151",
                options: {
                    dotsOptions: { color: "#3E5151", type: "classy" },
                    backgroundOptions: { color: "#FAF0E6" },
                    cornersSquareOptions: { color: "#DECBA4", type: "extra-rounded" },
                    cornersDotOptions: { color: "#3E5151", type: "dot" }
                }
            },
            {
                name: "Art",
                gradient: "linear-gradient(to right, #FF0099, #493240)",
                frameColor: "#FF0099",
                options: {
                    dotsOptions: { color: "#FF0099", type: "rounded" },
                    backgroundOptions: { color: "#FFFFFF" },
                    cornersSquareOptions: { color: "#493240", type: "extra-rounded" },
                    cornersDotOptions: { color: "#FF0099", type: "dot" }
                }
            },
            {
                name: "Nature",
                gradient: "linear-gradient(to right, #56AB2F, #A8E063)",
                frameColor: "#56AB2F",
                options: {
                    dotsOptions: { color: "#56AB2F", type: "dots" },
                    backgroundOptions: { color: "#F0FFF4" },
                    cornersSquareOptions: { color: "#A8E063", type: "extra-rounded" },
                    cornersDotOptions: { color: "#56AB2F", type: "dot" }
                }
            }
        ]
    },
    {
        id: "retro",
        label: "Retro & Vintage",
        templates: [
            {
                name: "80s Arcade",
                gradient: "linear-gradient(to right, #ff00cc, #333399)",
                frameColor: "#ff00cc",
                options: {
                    dotsOptions: { color: "#ff00cc", type: "square" },
                    backgroundOptions: { color: "#000000" },
                    cornersSquareOptions: { color: "#333399", type: "square" },
                    cornersDotOptions: { color: "#ff00cc", type: "square" }
                }
            },
            {
                name: "Vinyl Record",
                gradient: "linear-gradient(to right, #000000, #434343)",
                frameColor: "#000000",
                options: {
                    dotsOptions: { color: "#000000", type: "rounded" },
                    backgroundOptions: { color: "#f0f0f0" },
                    cornersSquareOptions: { color: "#000000", type: "extra-rounded" },
                    cornersDotOptions: { color: "#000000", type: "dot" }
                }
            },
            {
                name: "Polaroid",
                gradient: "linear-gradient(to right, #ff9966, #ff5e62)",
                frameColor: "#555555",
                options: {
                    dotsOptions: { color: "#555555", type: "classy" },
                    backgroundOptions: { color: "#ffffff" },
                    cornersSquareOptions: { color: "#333333", type: "extra-rounded" },
                    cornersDotOptions: { color: "#555555", type: "dot" }
                }
            },
            {
                name: "Old School",
                gradient: "linear-gradient(to right, #3E5151, #DECBA4)",
                frameColor: "#3E5151",
                options: {
                    dotsOptions: { color: "#3E5151", type: "square" },
                    backgroundOptions: { color: "#FAF0E6" },
                    cornersSquareOptions: { color: "#DECBA4", type: "square" },
                    cornersDotOptions: { color: "#3E5151", type: "square" }
                }
            }
        ]
    }
];

export default function QRTemplates({ setOptions, currentOptions, setFrameColor }: QRTemplatesProps) {
    return (
        <div className="space-y-4" >
            <Accordion type="single" collapsible className="w-full">
                {TEMPLATE_CATEGORIES.map((category) => (
                    <AccordionItem key={category.id} value={category.id}>
                        <AccordionTrigger className="text-base font-medium hover:no-underline hover:bg-muted/50 px-4 rounded-lg transition-colors">
                            {category.label}
                        </AccordionTrigger>
                        <AccordionContent className="pt-4 px-1">
                            <div className="grid grid-cols-2 gap-3">
                                {category.templates.map((template, index) => (
                                    <Button
                                        key={index}
                                        variant="outline"
                                        className={cn(
                                            "h-auto py-3 flex flex-col items-center justify-center gap-2 border-border/50 hover:border-primary/50 hover:bg-muted/50 transition-all",
                                            currentOptions.dotsOptions?.color === template.options.dotsOptions?.color && "border-primary bg-primary/5 ring-1 ring-primary"
                                        )}
                                        onClick={() => {
                                            setOptions({
                                                ...currentOptions,
                                                ...template.options,
                                                image: undefined // Reset logo when choosing template
                                            })
                                            setFrameColor(template.frameColor)
                                        }}
                                    >
                                        <div
                                            className="w-8 h-8 rounded-full shadow-sm"
                                            style={{ background: template.gradient }}
                                        />
                                        <span className="text-xs font-medium text-center">{template.name}</span>
                                    </Button>
                                ))}
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div >
    )
}
