import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, Mail, CheckCircle } from "lucide-react"

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Colorful Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-green-100 via-white to-yellow-100" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-green-300/50 to-cyan-300/50 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-gradient-to-tr from-yellow-300/50 to-orange-300/50 rounded-full blur-3xl" />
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
        <Card className="w-full max-w-md border-2 border-green-200/50 bg-white/80 backdrop-blur-sm shadow-xl text-center">
          <CardHeader className="space-y-4">
            <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-cyan-400 flex items-center justify-center shadow-lg">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl text-gray-800" style={{ fontFamily: 'var(--font-heading)' }}>
              Kayit Basarili!
            </CardTitle>
            <CardDescription className="text-base text-gray-600">
              Hesabiniz olusturuldu. Lutfen e-posta adresinizi dogrulayin.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 flex items-start gap-3">
              <Mail className="w-5 h-5 text-blue-500 mt-0.5" />
              <div className="text-left">
                <p className="text-sm font-medium text-gray-800">E-postanizi kontrol edin</p>
                <p className="text-sm text-gray-600">
                  Size gonderdigimiz onay linkine tiklayarak hesabinizi aktif edin.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <Link href="/auth/login">
                <Button className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white shadow-lg shadow-orange-300/50">
                  Giris Sayfasina Don
                </Button>
              </Link>
              <p className="text-sm text-gray-500">
                E-posta gelmediyse spam klasorunu kontrol edin.
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
