"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, ArrowLeft, Send, Bot, User } from "lucide-react"

interface Message {
  role: "user" | "assistant"
  content: string
}

const SITE_RELATED_KEYWORDS = [
  "logo", "tasarım", "tasarim", "design", "ai", "yapay zeka", "giris", "giriş", "kayit", "kayıt",
  "sifre", "şifre", "hesap", "proje", "kaydet", "indir", "download", "export", "renk", "font",
  "yazı", "yazi", "sekil", "şekil", "editor", "editör", "düzenle", "duzenle", "olustur", "oluştur",
  "nasil", "nasıl", "nedir", "ne", "fiyat", "ucret", "ücret", "para", "odeme", "ödeme",
  "uyelik", "üyelik", "abone", "premium", "free", "bedava", "ucretsiz", "ücretsiz", "kullan",
  "site", "platform", "uygulama", "app", "agoralogom", "agora", "yardim", "yardım", "help", "destek"
]

function isRelevantQuestion(text: string): boolean {
  const lowerText = text.toLowerCase()
  return SITE_RELATED_KEYWORDS.some(keyword => lowerText.includes(keyword))
}

function generateResponse(question: string): string {
  const q = question.toLowerCase()

  if (q.includes("merhaba") || q.includes("selam") || q.includes("hey")) {
    return "Merhaba! AgoraLogom Destek Hattina hosgeldiniz. Size logo tasarim platformumuz hakkinda nasil yardimci olabilirim?"
  }

  if (!isRelevantQuestion(question)) {
    return "Uzgunum, bu konuda size yardimci olamam. Ben yalnizca AgoraLogom logo tasarim platformu ile ilgili sorulari cevaplayabilirim. Logo tasarimi, hesap islemleri veya platform ozellikleri hakkinda sorulariniz varsa size yardimci olmaktan mutluluk duyarim."
  }

  if (q.includes("giris") || q.includes("giriş") || q.includes("login")) {
    return "Giris yapmak icin e-posta adresinizi ve sifrenizi kullanabilirsiniz. Eger hesabiniz yoksa 'Kayit Ol' butonuna tiklayarak yeni bir hesap olusturabilirsiniz. Sifrenizi unuttuysaniz 'Sifremi Unuttum' linkine tiklayarak sifrenizi sifirlayabilirsiniz."
  }

  if (q.includes("kayit") || q.includes("kayıt") || q.includes("hesap olustur") || q.includes("register")) {
    return "Kayit olmak icin ana sayfadaki 'Kayit Ol' butonuna tiklayin. E-posta adresinizi, bir takma ad veya isletme adinizi ve guvenli bir sifre belirleyin. Kayit sonrasi e-posta adresinize gelen onay linkine tiklayarak hesabinizi aktif edin."
  }

  if (q.includes("sifre") || q.includes("şifre") || q.includes("password")) {
    return "Sifrenizi unuttuysaniz giris sayfasindaki 'Sifremi Unuttum' linkine tiklayin. E-posta adresinizi girin ve size gonderilen link ile yeni sifrenizi belirleyin. Yeni sifrenizi iki kez girmeniz istenecektir."
  }

  if (q.includes("ai") || q.includes("yapay zeka") || q.includes("otomatik")) {
    return "AI ile logo olusturmak icin Dashboard'dan 'AI ile Olustur' sekmesine gidin. Marka adinizi, sektorunuzu ve istediginiz tarzi yazin. Yapay zeka sizin icin profesyonel logo onerileri olusturacaktir. Begendiklerinizi kaydedebilir ve duzenleyebilirsiniz."
  }

  if (q.includes("manuel") || q.includes("kendim") || q.includes("el ile") || q.includes("editor") || q.includes("editör")) {
    return "Manuel tasarim icin Dashboard'dan 'Kendin Olustur' sekmesine gidin. Burada sekiller, metinler, renkler ve fontlar kullanarak kendi logonuzu sifirdan tasarlayabilirsiniz. Drag-and-drop ozelligiyle elemanlari kolayca yerlestirin."
  }

  if (q.includes("kaydet") || q.includes("indir") || q.includes("download") || q.includes("export")) {
    return "Logonuzu kaydetmek icin editor'daki 'Kaydet' butonunu kullanin. Projeleriniz otomatik olarak hesabiniza kaydedilir. Logonuzu PNG, SVG veya PDF formatinda indirmek icin 'Indir' butonunu kullanabilirsiniz."
  }

  if (q.includes("ozellik") || q.includes("özellik") || q.includes("ne yapabilirim") || q.includes("neler var")) {
    return "AgoraLogom ile sunlari yapabilirsiniz:\n\n• AI destekli otomatik logo olusturma\n• Manuel logo tasarim editoru\n• Yuzlerce font ve sekil secenegi\n• Renk paleti araclari\n• PNG, SVG, PDF formatinda export\n• Projelerinizi kaydetme ve yonetme\n• Sinirsiz revizyon imkani"
  }

  if (q.includes("fiyat") || q.includes("ucret") || q.includes("ücret") || q.includes("para") || q.includes("bedava") || q.includes("free")) {
    return "AgoraLogom'nin temel ozellikleri ucretsizdir. Hesap olusturarak hemen logo tasarlamaya baslayabilirsiniz. Premium ozellikler ve yuksek cozunurluklu export secenekleri icin fiyatlandirma sayfamizi inceleyebilirsiniz."
  }

  return "AgoraLogom, yapay zeka destekli profesyonel logo tasarim platformudur. AI ile otomatik logo olusturabilir veya manuel editoru kullanarak kendi logonuzu tasarlayabilirsiniz. Giris/kayit, logo olusturma, kaydetme veya diger konularda size yardimci olabilirim. Sorunuzu daha detayli sorarsaniz daha iyi yardimci olabilirim."
}

export default function SupportPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Merhaba! AgoraLogom Destek Hattina hosgeldiniz. Logo tasarim platformumuz hakkinda size nasil yardimci olabilirim?"
    }
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  async function handleSend(e: React.FormEvent) {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = input.trim()
    setInput("")
    setMessages(prev => [...prev, { role: "user", content: userMessage }])
    setIsTyping(true)

    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700))

    const response = generateResponse(userMessage)
    setMessages(prev => [...prev, { role: "assistant", content: response }])
    setIsTyping(false)
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Colorful Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-100 via-white to-orange-100" />
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-blue-300/50 to-cyan-300/50 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-gradient-to-tr from-yellow-300/50 to-orange-300/50 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="w-full py-6 px-8 backdrop-blur-sm bg-white/50 border-b border-cyan-200/50">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 via-orange-500 to-blue-500 flex items-center justify-center shadow-lg shadow-orange-300/50">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent" style={{ fontFamily: 'var(--font-heading)' }}>
                Destek Hatti
              </h1>
              <p className="text-xs text-cyan-600/70">AI Destekli Yardim</p>
            </div>
          </div>
          <Link href="/auth/login">
            <Button variant="ghost" size="sm" className="gap-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50">
              <ArrowLeft className="w-4 h-4" />
              Girise Don
            </Button>
          </Link>
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-1 flex flex-col max-w-4xl mx-auto w-full">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {message.role === "assistant" && (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center shrink-0 shadow-md">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              )}
              <Card className={`max-w-[80%] border-2 ${
                message.role === "user" 
                  ? "bg-gradient-to-r from-orange-500 to-yellow-500 text-white border-orange-300" 
                  : "bg-white/90 border-cyan-200"
              }`}>
                <CardContent className="p-3">
                  <p className={`text-sm whitespace-pre-line ${message.role === "user" ? "text-white" : "text-gray-700"}`}>
                    {message.content}
                  </p>
                </CardContent>
              </Card>
              {message.role === "user" && (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-yellow-400 flex items-center justify-center shrink-0 shadow-md">
                  <User className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center shrink-0 shadow-md">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <Card className="bg-white/90 border-2 border-cyan-200">
                <CardContent className="p-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                    <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                    <span className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-cyan-200/50 backdrop-blur-sm bg-white/50">
          <form onSubmit={handleSend} className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Sorunuzu yazin..."
              className="flex-1 border-2 border-gray-200 focus:border-cyan-400 bg-white"
              disabled={isTyping}
            />
            <Button 
              type="submit" 
              disabled={isTyping || !input.trim()}
              className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-lg shadow-blue-300/50"
            >
              <Send className="w-4 h-4" />
              <span className="sr-only">Gonder</span>
            </Button>
          </form>
          <p className="text-xs text-gray-500 text-center mt-2">
            Bu destek hatti yalnizca AgoraLogom platformu ile ilgili sorulari cevaplayabilir.
          </p>
        </div>
      </main>
    </div>
  )
}
