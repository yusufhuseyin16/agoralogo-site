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
import { Sparkles, Lock, Eye, EyeOff, CheckCircle } from "lucide-react"

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  async function handleResetPassword(e: React.FormEvent) {
    e.preventDefault()

    if (password !== confirmPassword) {
      toast.error("Sifreler eslesmiyor", {
        description: "Lutfen sifrelerin ayni oldugundan emin olun.",
      })
      return
    }

    if (password.length < 6) {
      toast.error("Sifre cok kisa", {
        description: "Sifreniz en az 6 karakter olmalidir.",
      })
      return
    }

    setLoading(true)

    const { error } = await supabase.auth.updateUser({
      password: password,
    })

    if (error) {
      toast.error("Hata olustu", {
        description: error.message,
      })
      setLoading(false)
      return
    }

    setSuccess(true)
    toast.success("Sifre guncellendi!", {
      description: "Yeni sifreniz basariyla kaydedildi.",
    })
  }

  if (success) {
    return (
      <div className="min-h-screen flex flex-col">
        {/* Colorful Background */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-green-100 via-white to-cyan-100" />
          <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-green-300/50 to-cyan-300/50 rounded-full blur-3xl" />
        </div>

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

        <main className="flex-1 flex items-center justify-center px-4 pb-12">
          <Card className="w-full max-w-md border-2 border-green-200/50 bg-white/80 backdrop-blur-sm shadow-xl text-center">
            <CardHeader className="space-y-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-cyan-400 flex items-center justify-center shadow-lg">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-2xl text-gray-800" style={{ fontFamily: 'var(--font-heading)' }}>
                Sifre Guncellendi!
              </CardTitle>
              <CardDescription className="text-base text-gray-600">
                Yeni sifreniz basariyla kaydedildi. Artik giris yapabilirsiniz.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/auth/login">
                <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-lg shadow-blue-300/50">
                  Giris Yap
                </Button>
              </Link>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Colorful Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-white to-cyan-100" />
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-blue-300/50 to-cyan-300/50 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-gradient-to-tr from-yellow-300/50 to-orange-300/50 rounded-full blur-3xl" />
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
        <Card className="w-full max-w-md border-2 border-blue-200/50 bg-white/80 backdrop-blur-sm shadow-xl shadow-blue-200/20">
          <CardHeader className="text-center space-y-2">
            <CardTitle className="text-2xl text-gray-800" style={{ fontFamily: 'var(--font-heading)' }}>
              Yeni Sifre Belirleyin
            </CardTitle>
            <CardDescription className="text-gray-600">
              Yeni sifrenizi girin ve onaylayin.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password" className="text-gray-700">Yeni Sifre</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="En az 6 karakter"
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

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-gray-700">Sifre Tekrar</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400" />
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Sifrenizi tekrar girin"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="pl-10 pr-10 border-2 border-gray-200 focus:border-cyan-400 bg-white"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-lg shadow-blue-300/50" 
                disabled={loading}
              >
                {loading ? "Kaydediliyor..." : "Sifreyi Guncelle"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
