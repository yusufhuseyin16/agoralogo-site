"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "sonner"
import { Sparkles, Mail, ArrowLeft, CheckCircle } from "lucide-react"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const supabase = createClient()

  async function handleResetPassword(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`,
    })

    if (error) {
      toast.error("Hata olustu", {
        description: error.message,
      })
      setLoading(false)
      return
    }

    setSent(true)
    toast.success("E-posta gonderildi!", {
      description: "Sifre sifirlama linki e-posta adresinize gonderildi.",
    })
  }

  if (sent) {
    return (
      <div className="min-h-screen flex flex-col">
        {/* Colorful Background */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-green-100 via-white to-blue-100" />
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
                E-posta Gonderildi!
              </CardTitle>
              <CardDescription className="text-base text-gray-600">
                Sifre sifirlama linki e-posta adresinize gonderildi.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-500 mt-0.5" />
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-800">E-postanizi kontrol edin</p>
                  <p className="text-sm text-gray-600">
                    Gonderilen linke tiklayarak yeni sifrenizi belirleyin.
                  </p>
                </div>
              </div>

              <Link href="/auth/login">
                <Button variant="outline" className="w-full gap-2 border-2 border-blue-200 text-blue-600 hover:bg-blue-50">
                  <ArrowLeft className="w-4 h-4" />
                  Giris Sayfasina Don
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
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-100 via-white to-blue-100" />
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-yellow-300/50 to-orange-300/50 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-gradient-to-tr from-blue-300/50 to-cyan-300/50 rounded-full blur-3xl" />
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
        <Card className="w-full max-w-md border-2 border-yellow-200/50 bg-white/80 backdrop-blur-sm shadow-xl shadow-yellow-200/20">
          <CardHeader className="text-center space-y-2">
            <CardTitle className="text-2xl text-gray-800" style={{ fontFamily: 'var(--font-heading)' }}>
              Sifremi Unuttum
            </CardTitle>
            <CardDescription className="text-gray-600">
              E-posta adresinizi girin, size sifre sifirlama linki gonderelim.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleResetPassword} className="space-y-4">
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

              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white shadow-lg shadow-yellow-300/50" 
                disabled={loading}
              >
                {loading ? "Gonderiliyor..." : "Sifirlama Linki Gonder"}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <Link href="/auth/login">
                <Button variant="ghost" className="gap-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                  <ArrowLeft className="w-4 h-4" />
                  Girise Don
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
