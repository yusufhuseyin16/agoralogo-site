"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import { Wand2, Sparkles, Download, Save, RefreshCw } from "lucide-react"

interface AILogoGeneratorProps {
  userId: string
}

const STYLES = [
  { value: "modern", label: "Modern" },
  { value: "minimalist", label: "Minimalist" },
  { value: "vintage", label: "Vintage" },
  { value: "playful", label: "Eglenceli" },
  { value: "professional", label: "Profesyonel" },
  { value: "tech", label: "Teknoloji" },
  { value: "organic", label: "Organik" },
  { value: "geometric", label: "Geometrik" },
]

const INDUSTRIES = [
  { value: "technology", label: "Teknoloji" },
  { value: "food", label: "Yiyecek & Icecek" },
  { value: "fashion", label: "Moda" },
  { value: "health", label: "Saglik" },
  { value: "education", label: "Egitim" },
  { value: "finance", label: "Finans" },
  { value: "entertainment", label: "Eglence" },
  { value: "sports", label: "Spor" },
  { value: "travel", label: "Seyahat" },
  { value: "other", label: "Diger" },
]

const COLOR_SCHEMES = [
  { value: "blue", label: "Mavi Tonlari", colors: ["#1e40af", "#3b82f6", "#93c5fd"] },
  { value: "green", label: "Yesil Tonlari", colors: ["#166534", "#22c55e", "#86efac"] },
  { value: "red", label: "Kirmizi Tonlari", colors: ["#991b1b", "#ef4444", "#fca5a5"] },
  { value: "purple", label: "Mor Tonlari", colors: ["#6b21a8", "#a855f7", "#d8b4fe"] },
  { value: "orange", label: "Turuncu Tonlari", colors: ["#c2410c", "#f97316", "#fdba74"] },
  { value: "monochrome", label: "Siyah-Beyaz", colors: ["#000000", "#6b7280", "#ffffff"] },
  { value: "gradient", label: "Gradient", colors: ["#8b5cf6", "#ec4899", "#f43f5e"] },
]

interface GeneratedLogo {
  id: string
  svg: string
  name: string
  style: string
}

export default function AILogoGenerator({ userId }: AILogoGeneratorProps) {
  const [brandName, setBrandName] = useState("")
  const [tagline, setTagline] = useState("")
  const [industry, setIndustry] = useState("")
  const [style, setStyle] = useState("")
  const [colorScheme, setColorScheme] = useState("")
  const [description, setDescription] = useState("")
  const [generating, setGenerating] = useState(false)
  const [generatedLogos, setGeneratedLogos] = useState<GeneratedLogo[]>([])
  const [selectedLogo, setSelectedLogo] = useState<GeneratedLogo | null>(null)
  const [saving, setSaving] = useState(false)

  const supabase = createClient()

  function generateLogoSVG(name: string, styleType: string, colors: string[]): string {
    const primaryColor = colors[0]
    const secondaryColor = colors[1]
    const initial = name.charAt(0).toUpperCase()
    
    const styles: Record<string, string> = {
      modern: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:${primaryColor};stop-opacity:1" />
              <stop offset="100%" style="stop-color:${secondaryColor};stop-opacity:1" />
            </linearGradient>
          </defs>
          <rect x="20" y="20" width="160" height="160" rx="40" fill="url(#grad1)"/>
          <text x="100" y="125" font-family="Arial, sans-serif" font-size="80" font-weight="bold" fill="white" text-anchor="middle">${initial}</text>
        </svg>
      `,
      minimalist: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="80" fill="none" stroke="${primaryColor}" stroke-width="4"/>
          <text x="100" y="118" font-family="Arial, sans-serif" font-size="60" font-weight="300" fill="${primaryColor}" text-anchor="middle">${initial}</text>
        </svg>
      `,
      vintage: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="85" fill="none" stroke="${primaryColor}" stroke-width="6"/>
          <circle cx="100" cy="100" r="70" fill="${primaryColor}"/>
          <text x="100" y="120" font-family="Georgia, serif" font-size="70" fill="white" text-anchor="middle">${initial}</text>
          <circle cx="100" cy="100" r="90" fill="none" stroke="${primaryColor}" stroke-width="2"/>
        </svg>
      `,
      playful: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style="stop-color:${primaryColor}" />
              <stop offset="100%" style="stop-color:${secondaryColor}" />
            </linearGradient>
          </defs>
          <ellipse cx="100" cy="100" rx="90" ry="75" fill="url(#grad2)"/>
          <text x="100" y="120" font-family="Comic Sans MS, cursive" font-size="70" fill="white" text-anchor="middle">${initial}</text>
        </svg>
      `,
      professional: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="15" y="15" width="170" height="170" fill="${primaryColor}"/>
          <rect x="25" y="25" width="150" height="150" fill="white"/>
          <text x="100" y="125" font-family="Times New Roman, serif" font-size="80" font-weight="bold" fill="${primaryColor}" text-anchor="middle">${initial}</text>
        </svg>
      `,
      tech: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <polygon points="100,10 190,60 190,140 100,190 10,140 10,60" fill="${primaryColor}"/>
          <polygon points="100,30 170,70 170,130 100,170 30,130 30,70" fill="${secondaryColor}"/>
          <text x="100" y="118" font-family="Arial, sans-serif" font-size="55" font-weight="bold" fill="white" text-anchor="middle">${initial}</text>
        </svg>
      `,
      organic: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M100,20 Q160,20 170,80 Q180,140 100,180 Q20,140 30,80 Q40,20 100,20" fill="${primaryColor}"/>
          <text x="100" y="118" font-family="Brush Script MT, cursive" font-size="70" fill="white" text-anchor="middle">${initial}</text>
        </svg>
      `,
      geometric: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <polygon points="100,15 185,100 100,185 15,100" fill="${primaryColor}"/>
          <polygon points="100,40 160,100 100,160 40,100" fill="${secondaryColor}"/>
          <text x="100" y="115" font-family="Arial, sans-serif" font-size="50" font-weight="bold" fill="white" text-anchor="middle">${initial}</text>
        </svg>
      `,
    }

    return styles[styleType] || styles.modern
  }

  async function handleGenerate() {
    if (!brandName.trim()) {
      toast.error("Marka adi gerekli")
      return
    }

    setGenerating(true)
    setGeneratedLogos([])
    setSelectedLogo(null)

    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 1500))

    const selectedColors = COLOR_SCHEMES.find(c => c.value === colorScheme)?.colors || COLOR_SCHEMES[0].colors
    const selectedStyle = style || "modern"

    // Generate multiple variations
    const logos: GeneratedLogo[] = STYLES
      .filter(s => !style || s.value === style)
      .slice(0, 4)
      .map((s, index) => ({
        id: `logo-${Date.now()}-${index}`,
        svg: generateLogoSVG(brandName, s.value, selectedColors),
        name: `${brandName} - ${s.label}`,
        style: s.value,
      }))

    setGeneratedLogos(logos)
    setGenerating(false)
    toast.success("Logolar olusturuldu!")
  }

  async function handleSave() {
    if (!selectedLogo) {
      toast.error("Lutfen bir logo secin")
      return
    }

    setSaving(true)

    const { error } = await supabase.from("projects").insert({
      user_id: userId,
      name: selectedLogo.name,
      type: "ai",
      data: {
        svg: selectedLogo.svg,
        brandName,
        tagline,
        industry,
        style: selectedLogo.style,
        colorScheme,
        description,
      },
    })

    if (error) {
      toast.error("Kaydetme hatasi", { description: error.message })
      setSaving(false)
      return
    }

    toast.success("Proje kaydedildi!")
    setSaving(false)
    window.location.reload()
  }

  function handleDownload() {
    if (!selectedLogo) {
      toast.error("Lutfen bir logo secin")
      return
    }

    const blob = new Blob([selectedLogo.svg], { type: "image/svg+xml" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${selectedLogo.name.replace(/\s+/g, "-").toLowerCase()}.svg`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    toast.success("Logo indirildi!")
  }

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Input Panel */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wand2 className="w-5 h-5 text-primary" />
            AI Logo Olusturucu
          </CardTitle>
          <CardDescription>
            Marka bilgilerinizi girin, yapay zeka sizin icin profesyonel logolar olustursun.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="brandName">Marka / Isletme Adi *</Label>
            <Input
              id="brandName"
              placeholder="Ornek: TechCorp"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tagline">Slogan (Opsiyonel)</Label>
            <Input
              id="tagline"
              placeholder="Ornek: Teknolojinin Gelecegi"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Sektor</Label>
              <Select value={industry} onValueChange={setIndustry}>
                <SelectTrigger>
                  <SelectValue placeholder="Seciniz" />
                </SelectTrigger>
                <SelectContent>
                  {INDUSTRIES.map((ind) => (
                    <SelectItem key={ind.value} value={ind.value}>
                      {ind.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Tarz</Label>
              <Select value={style} onValueChange={setStyle}>
                <SelectTrigger>
                  <SelectValue placeholder="Seciniz" />
                </SelectTrigger>
                <SelectContent>
                  {STYLES.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Renk Semasi</Label>
            <Select value={colorScheme} onValueChange={setColorScheme}>
              <SelectTrigger>
                <SelectValue placeholder="Seciniz" />
              </SelectTrigger>
              <SelectContent>
                {COLOR_SCHEMES.map((scheme) => (
                  <SelectItem key={scheme.value} value={scheme.value}>
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {scheme.colors.map((color, i) => (
                          <div
                            key={i}
                            className="w-4 h-4 rounded-full -ml-1 first:ml-0 border border-background"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                      <span>{scheme.label}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Ek Aciklama (Opsiyonel)</Label>
            <Textarea
              id="description"
              placeholder="Logo hakkinda ek istekleriniz..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>

          <Button
            onClick={handleGenerate}
            disabled={generating || !brandName.trim()}
            className="w-full gap-2"
          >
            {generating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Olusturuluyor...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Logo Olustur
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Preview Panel */}
      <Card>
        <CardHeader>
          <CardTitle>Olusturulan Logolar</CardTitle>
          <CardDescription>
            Begendiklerinizi secerek kaydedin veya indirin.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {generatedLogos.length === 0 ? (
            <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <Wand2 className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Logolar burada gorunecek</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {generatedLogos.map((logo) => (
                  <button
                    key={logo.id}
                    onClick={() => setSelectedLogo(logo)}
                    className={`aspect-square bg-muted rounded-lg p-4 transition-all ${
                      selectedLogo?.id === logo.id
                        ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                        : "hover:bg-muted/80"
                    }`}
                  >
                    <div
                      className="w-full h-full"
                      dangerouslySetInnerHTML={{ __html: logo.svg }}
                    />
                  </button>
                ))}
              </div>

              {selectedLogo && (
                <div className="flex gap-2 pt-4 border-t border-border">
                  <Button onClick={handleSave} disabled={saving} className="flex-1 gap-2">
                    <Save className="w-4 h-4" />
                    {saving ? "Kaydediliyor..." : "Kaydet"}
                  </Button>
                  <Button onClick={handleDownload} variant="outline" className="flex-1 gap-2">
                    <Download className="w-4 h-4" />
                    Indir (SVG)
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
