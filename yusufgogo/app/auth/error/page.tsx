import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, AlertTriangle, ArrowLeft, MessageCircle } from "lucide-react"

export default function AuthErrorPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="w-full py-6 px-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
              LogoForge AI
            </h1>
            <p className="text-xs text-muted-foreground">Yusuf Huseyinoglu sunar</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 pb-12">
        <Card className="w-full max-w-md border-border/50 bg-card/50 backdrop-blur-sm text-center">
          <CardHeader className="space-y-4">
            <div className="mx-auto w-16 h-16 rounded-full bg-destructive/20 flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-destructive" />
            </div>
            <CardTitle className="text-2xl" style={{ fontFamily: 'var(--font-heading)' }}>
              Bir Hata Olustu
            </CardTitle>
            <CardDescription className="text-base">
              Kimlik dogrulama islemi sirasinda bir hata olustu. Lutfen tekrar deneyin.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/auth/login">
              <Button className="w-full gap-2">
                <ArrowLeft className="w-4 h-4" />
                Giris Sayfasina Don
              </Button>
            </Link>
            <Link href="/auth/support">
              <Button variant="outline" className="w-full gap-2">
                <MessageCircle className="w-4 h-4" />
                Destek Hatti
              </Button>
            </Link>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
