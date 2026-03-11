"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "sonner"
import { Eye, EyeOff, Sparkles, Mail, Lock, MessageCircle } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      toast.error("Giris basarisiz", {
        description: "E-posta veya sifre hatali. Lutfen tekrar deneyin.",
      })
      setLoading(false)
      return
    }

    toast.success("Giris basarili!", {
      description: "Hosgeldiniz! Yonlendiriliyorsunuz...",
    })
    router.push("/dashboard")
    router.refresh()
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Colorful Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-white to-yellow-100" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-yellow-300/50 to-orange-300/50 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-gradient-to-tr from-blue-300/50 to-cyan-300/50 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="w-full py-6 px-8">
        <Link href="/" className="flex items-center gap-3 w-fit">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 via-orange-500 to-blue-500 flex items-center justify-center shadow-lg shadow-orange-300/50">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent" style={{ fontFamily: 'var(--font-heading)' }}>
              AgoraLogom
            </h1>
            <p className="text-xs text-orange-600/70">Yusuf Huseyinoglu sunar</p>
          </div>
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 pb-12">
        <Card className="w-full max-w-md border-2 border-yellow-200/50 bg-white/80 backdrop-blur-sm shadow-xl shadow-orange-200/20">
          <CardHeader className="text-center space-y-2">
            <CardTitle className="text-2xl text-gray-800" style={{ fontFamily: 'var(--font-heading)' }}>
              Tekrar Hosgeldiniz
            </CardTitle>
            <CardDescription className="text-gray-600">
              Hesabiniza giris yapin ve logo tasarlamaya devam edin
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-700">E-posta</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-orange-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="ornek@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 border-2 border-gray-200 focus:border-orange-400 bg-white"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-gray-700">Sifre</Label>
                  <Link
                    href="/auth/forgot-password"
                    className="text-sm text-blue-600 hover:text-blue-700 hover:underline"
                  >
                    Sifremi unuttum
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Sifrenizi girin"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 border-2 border-gray-200 focus:border-blue-400 bg-white"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white shadow-lg shadow-orange-300/50" 
                disabled={loading}
              >
                {loading ? "Giris yapiliyor..." : "Giris Yap"}
              </Button>
            </form>

            <div className="mt-6 text-center space-y-4">
              <p className="text-sm text-gray-600">
                Hesabiniz yok mu?{" "}
                <Link href="/auth/sign-up" className="text-orange-600 hover:text-orange-700 hover:underline font-medium">
                  Kayit olun
                </Link>
              </p>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-gray-500">veya</span>
                </div>
              </div>

              <Link href="/auth/support">
                <Button variant="outline" className="w-full gap-2 border-2 border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-300">
                  <MessageCircle className="w-4 h-4" />
                  Destek Hatti
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
