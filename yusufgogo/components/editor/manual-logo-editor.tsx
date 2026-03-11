"use client"

import { useState, useRef } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"
import { PenTool, Type, Square, Circle, Triangle, Star, Download, Save, Trash2, Plus } from "lucide-react"

interface ManualLogoEditorProps {
  userId: string
}

interface CanvasElement {
  id: string
  type: "text" | "rectangle" | "circle" | "triangle" | "star"
  x: number
  y: number
  width: number
  height: number
  fill: string
  text?: string
  fontSize?: number
  fontFamily?: string
  rotation: number
}

const FONTS = [
  { value: "Arial, sans-serif", label: "Arial" },
  { value: "Georgia, serif", label: "Georgia" },
  { value: "Times New Roman, serif", label: "Times New Roman" },
  { value: "Verdana, sans-serif", label: "Verdana" },
  { value: "Courier New, monospace", label: "Courier" },
  { value: "Impact, sans-serif", label: "Impact" },
]

const COLORS = [
  "#000000", "#ffffff", "#ef4444", "#f97316", "#eab308",
  "#22c55e", "#14b8a6", "#3b82f6", "#8b5cf6", "#ec4899",
  "#6b7280", "#1e40af", "#166534", "#991b1b", "#6b21a8",
]

export default function ManualLogoEditor({ userId }: ManualLogoEditorProps) {
  const [elements, setElements] = useState<CanvasElement[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [projectName, setProjectName] = useState("")
  const [backgroundColor, setBackgroundColor] = useState("#ffffff")
  const [saving, setSaving] = useState(false)
  const canvasRef = useRef<HTMLDivElement>(null)
  const supabase = createClient()

  const selectedElement = elements.find(el => el.id === selectedId)

  function addElement(type: CanvasElement["type"]) {
    const newElement: CanvasElement = {
      id: `element-${Date.now()}`,
      type,
      x: 80,
      y: 80,
      width: type === "text" ? 120 : 60,
      height: type === "text" ? 40 : 60,
      fill: type === "text" ? "#000000" : "#3b82f6",
      rotation: 0,
      ...(type === "text" && {
        text: "Marka",
        fontSize: 32,
        fontFamily: "Arial, sans-serif",
      }),
    }
    setElements([...elements, newElement])
    setSelectedId(newElement.id)
  }

  function updateElement(id: string, updates: Partial<CanvasElement>) {
    setElements(elements.map(el => 
      el.id === id ? { ...el, ...updates } : el
    ))
  }

  function deleteElement(id: string) {
    setElements(elements.filter(el => el.id !== id))
    if (selectedId === id) setSelectedId(null)
  }

  function renderElement(element: CanvasElement) {
    const isSelected = element.id === selectedId
    const baseStyle: React.CSSProperties = {
      position: "absolute",
      left: element.x,
      top: element.y,
      transform: `rotate(${element.rotation}deg)`,
      cursor: "move",
      outline: isSelected ? "2px solid #3b82f6" : "none",
      outlineOffset: "2px",
    }

    switch (element.type) {
      case "text":
        return (
          <div
            key={element.id}
            style={{
              ...baseStyle,
              color: element.fill,
              fontSize: element.fontSize,
              fontFamily: element.fontFamily,
              fontWeight: "bold",
              whiteSpace: "nowrap",
            }}
            onClick={() => setSelectedId(element.id)}
          >
            {element.text}
          </div>
        )
      case "rectangle":
        return (
          <div
            key={element.id}
            style={{
              ...baseStyle,
              width: element.width,
              height: element.height,
              backgroundColor: element.fill,
              borderRadius: "4px",
            }}
            onClick={() => setSelectedId(element.id)}
          />
        )
      case "circle":
        return (
          <div
            key={element.id}
            style={{
              ...baseStyle,
              width: element.width,
              height: element.width,
              backgroundColor: element.fill,
              borderRadius: "50%",
            }}
            onClick={() => setSelectedId(element.id)}
          />
        )
      case "triangle":
        return (
          <div
            key={element.id}
            style={{
              ...baseStyle,
              width: 0,
              height: 0,
              borderLeft: `${element.width / 2}px solid transparent`,
              borderRight: `${element.width / 2}px solid transparent`,
              borderBottom: `${element.height}px solid ${element.fill}`,
              backgroundColor: "transparent",
            }}
            onClick={() => setSelectedId(element.id)}
          />
        )
      case "star":
        return (
          <svg
            key={element.id}
            width={element.width}
            height={element.height}
            viewBox="0 0 24 24"
            style={{
              ...baseStyle,
              fill: element.fill,
            }}
            onClick={() => setSelectedId(element.id)}
          >
            <polygon points="12,2 15,9 22,9 17,14 19,21 12,17 5,21 7,14 2,9 9,9" />
          </svg>
        )
    }
  }

  function generateSVG(): string {
    const svgElements = elements.map(el => {
      const transform = `translate(${el.x}, ${el.y}) rotate(${el.rotation})`
      
      switch (el.type) {
        case "text":
          return `<text transform="${transform}" fill="${el.fill}" font-size="${el.fontSize}" font-family="${el.fontFamily}" font-weight="bold">${el.text}</text>`
        case "rectangle":
          return `<rect transform="${transform}" width="${el.width}" height="${el.height}" fill="${el.fill}" rx="4"/>`
        case "circle":
          return `<circle transform="${transform}" r="${el.width / 2}" cx="${el.width / 2}" cy="${el.width / 2}" fill="${el.fill}"/>`
        case "triangle":
          return `<polygon transform="${transform}" points="${el.width / 2},0 ${el.width},${el.height} 0,${el.height}" fill="${el.fill}"/>`
        case "star":
          return `<polygon transform="${transform} scale(${el.width / 24})" points="12,2 15,9 22,9 17,14 19,21 12,17 5,21 7,14 2,9 9,9" fill="${el.fill}"/>`
        default:
          return ""
      }
    }).join("\n  ")

    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <rect width="200" height="200" fill="${backgroundColor}"/>
  ${svgElements}
</svg>`
  }

  async function handleSave() {
    if (!projectName.trim()) {
      toast.error("Proje adi gerekli")
      return
    }

    if (elements.length === 0) {
      toast.error("En az bir eleman ekleyin")
      return
    }

    setSaving(true)

    const { error } = await supabase.from("projects").insert({
      user_id: userId,
      name: projectName,
      type: "manual",
      data: {
        elements,
        backgroundColor,
        svg: generateSVG(),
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
    if (elements.length === 0) {
      toast.error("En az bir eleman ekleyin")
      return
    }

    const svg = generateSVG()
    const blob = new Blob([svg], { type: "image/svg+xml" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${projectName || "logo"}.svg`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    toast.success("Logo indirildi!")
  }

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Tools Panel */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PenTool className="w-5 h-5 text-primary" />
            Araclar
          </CardTitle>
          <CardDescription>
            Sekil ve metin ekleyin
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Sekiller</Label>
            <div className="grid grid-cols-5 gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => addElement("rectangle")}
                title="Dikdortgen"
              >
                <Square className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => addElement("circle")}
                title="Daire"
              >
                <Circle className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => addElement("triangle")}
                title="Ucgen"
              >
                <Triangle className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => addElement("star")}
                title="Yildiz"
              >
                <Star className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => addElement("text")}
                title="Metin"
              >
                <Type className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Arkaplan Rengi</Label>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((color) => (
                <button
                  key={color}
                  className={`w-8 h-8 rounded-lg border-2 transition-all ${
                    backgroundColor === color ? "border-primary scale-110" : "border-transparent"
                  }`}
                  style={{ backgroundColor: color }}
                  onClick={() => setBackgroundColor(color)}
                />
              ))}
            </div>
          </div>

          {selectedElement && (
            <div className="space-y-4 pt-4 border-t border-border">
              <div className="flex items-center justify-between">
                <Label>Secili Eleman</Label>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteElement(selectedElement.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="space-y-2">
                <Label>Renk</Label>
                <div className="flex flex-wrap gap-2">
                  {COLORS.map((color) => (
                    <button
                      key={color}
                      className={`w-6 h-6 rounded border-2 transition-all ${
                        selectedElement.fill === color ? "border-primary scale-110" : "border-transparent"
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => updateElement(selectedElement.id, { fill: color })}
                    />
                  ))}
                </div>
              </div>

              {selectedElement.type === "text" && (
                <>
                  <div className="space-y-2">
                    <Label>Metin</Label>
                    <Input
                      value={selectedElement.text || ""}
                      onChange={(e) => updateElement(selectedElement.id, { text: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Font Boyutu: {selectedElement.fontSize}px</Label>
                    <Slider
                      value={[selectedElement.fontSize || 32]}
                      onValueChange={([value]) => updateElement(selectedElement.id, { fontSize: value })}
                      min={12}
                      max={72}
                      step={1}
                    />
                  </div>
                </>
              )}

              {selectedElement.type !== "text" && (
                <div className="space-y-2">
                  <Label>Boyut: {selectedElement.width}px</Label>
                  <Slider
                    value={[selectedElement.width]}
                    onValueChange={([value]) => updateElement(selectedElement.id, { width: value, height: value })}
                    min={20}
                    max={150}
                    step={1}
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label>Dondurme: {selectedElement.rotation}</Label>
                <Slider
                  value={[selectedElement.rotation]}
                  onValueChange={([value]) => updateElement(selectedElement.id, { rotation: value })}
                  min={0}
                  max={360}
                  step={1}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Canvas */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Tuval</CardTitle>
          <CardDescription>
            Elemanlari tiklayarak secin ve duzenleyin
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            ref={canvasRef}
            className="aspect-square max-w-md mx-auto rounded-lg border-2 border-dashed border-border relative overflow-hidden"
            style={{ backgroundColor }}
            onClick={(e) => {
              if (e.target === canvasRef.current) {
                setSelectedId(null)
              }
            }}
          >
            {elements.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <Plus className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>Soldaki araclardan sekil ekleyin</p>
                </div>
              </div>
            )}
            {elements.map(renderElement)}
          </div>

          <div className="space-y-4 pt-4 border-t border-border">
            <div className="space-y-2">
              <Label htmlFor="projectName">Proje Adi</Label>
              <Input
                id="projectName"
                placeholder="Ornek: Sirket Logosu"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
              />
            </div>

            <div className="flex gap-2">
              <Button onClick={handleSave} disabled={saving} className="flex-1 gap-2">
                <Save className="w-4 h-4" />
                {saving ? "Kaydediliyor..." : "Kaydet"}
              </Button>
              <Button onClick={handleDownload} variant="outline" className="flex-1 gap-2">
                <Download className="w-4 h-4" />
                Indir (SVG)
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
