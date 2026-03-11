import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sparkles, Wand2, PenTool, Layers, Download, Shield, Zap, Star } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Colorful Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-100 via-orange-50 to-blue-100" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-yellow-300/40 to-orange-300/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-300/40 to-cyan-300/40 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-orange-200/30 to-yellow-200/30 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="w-full py-6 px-8 backdrop-blur-sm bg-white/50 border-b border-yellow-200/50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 via-orange-500 to-blue-500 flex items-center justify-center shadow-lg shadow-orange-300/50">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent" style={{ fontFamily: 'var(--font-heading)' }}>
                AgoraLogom
              </h1>
              <p className="text-sm text-orange-600/70">Yusuf Huseyinoglu sunar</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/auth/login">
              <Button variant="ghost" className="text-blue-700 hover:text-blue-800 hover:bg-blue-100">
                Giris Yap
              </Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button className="bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white shadow-lg shadow-orange-300/50">
                Ucretsiz Basla
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="py-20 px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-yellow-200 to-orange-200 text-orange-700 text-sm font-medium shadow-sm">
              <Sparkles className="w-4 h-4" />
              Yapay Zeka Destekli
              <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
            </div>
            
            <h2 
              className="text-5xl md:text-6xl font-bold tracking-tight text-balance text-gray-800"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Profesyonel Logonuzu
              <span className="bg-gradient-to-r from-orange-500 via-yellow-500 to-blue-500 bg-clip-text text-transparent"> Saniyeler </span>
              Icinde Olusturun
            </h2>
            
            <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty">
              AI ile otomatik logo olusturun veya guclu editorum ile kendiniz tasarlayin. 
              Profesyonel sonuclar, sinirsiz yaraticilik.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/auth/sign-up">
                <Button size="lg" className="gap-2 text-lg px-8 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-lg shadow-blue-300/50">
                  <Wand2 className="w-5 h-5" />
                  AI ile Baslayın
                </Button>
              </Link>
              <Link href="/auth/sign-up">
                <Button size="lg" variant="outline" className="gap-2 text-lg px-8 border-2 border-orange-400 text-orange-600 hover:bg-orange-50 hover:border-orange-500">
                  <PenTool className="w-5 h-5" />
                  Kendin Tasarla
                </Button>
              </Link>
            </div>

            {/* Decorative Elements */}
            <div className="flex justify-center gap-4 pt-8">
              <div className="w-3 h-3 rounded-full bg-yellow-400 animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-3 h-3 rounded-full bg-orange-400 animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-3 h-3 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '300ms' }} />
              <div className="w-3 h-3 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '450ms' }} />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h3 
                className="text-3xl font-bold mb-4 text-gray-800"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Neden <span className="text-orange-500">Agora</span><span className="text-blue-500">Logom</span>?
              </h3>
              <p className="text-gray-600 max-w-xl mx-auto">
                Profesyonel tasarim araclari ve yapay zeka bir arada
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <FeatureCard
                icon={<Wand2 className="w-6 h-6" />}
                title="AI Logo Olusturucu"
                description="Marka adinizi ve sektorunuzu girin, yapay zeka sizin icin profesyonel logolar olusturusun."
                color="yellow"
              />
              <FeatureCard
                icon={<PenTool className="w-6 h-6" />}
                title="Manuel Tasarim Editoru"
                description="Sekiller, fontlar ve renklerle kendi logonuzu sifirdan tasarlayin."
                color="orange"
              />
              <FeatureCard
                icon={<Layers className="w-6 h-6" />}
                title="Yuzlerce Sablon"
                description="Hazir sablonlar ve grafik ogelerle hizli baslangic yapin."
                color="blue"
              />
              <FeatureCard
                icon={<Download className="w-6 h-6" />}
                title="Coklu Format Export"
                description="PNG, SVG, PDF formatlarinda yuksek cozunurluklu export."
                color="cyan"
              />
              <FeatureCard
                icon={<Shield className="w-6 h-6" />}
                title="Guvenli Depolama"
                description="Tum projeleriniz bulutta guvenle saklanir ve her yerden erisilebilir."
                color="yellow"
              />
              <FeatureCard
                icon={<Zap className="w-6 h-6" />}
                title="Hizli ve Kolay"
                description="Dakikalar icinde profesyonel sonuclar elde edin."
                color="orange"
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-8">
          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-r from-yellow-400 via-orange-400 to-blue-500 rounded-3xl p-1 shadow-2xl shadow-orange-300/30">
              <div className="bg-white rounded-[22px] p-12 text-center space-y-6">
                <h3 
                  className="text-3xl font-bold text-gray-800"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Logo Tasarlamaya Hazir misiniz?
                </h3>
                <p className="text-gray-600">
                  Ucretsiz hesap olusturun ve hemen baslayin. Kredi karti gerekmez.
                </p>
                <Link href="/auth/sign-up">
                  <Button size="lg" className="gap-2 bg-gradient-to-r from-orange-500 via-yellow-500 to-orange-500 hover:from-orange-600 hover:via-yellow-600 hover:to-orange-600 text-white shadow-lg shadow-orange-300/50 px-8">
                    <Sparkles className="w-5 h-5" />
                    Ucretsiz Kayit Ol
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 px-8 backdrop-blur-sm bg-white/50 border-t border-yellow-200/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-400 via-orange-500 to-blue-500 flex items-center justify-center shadow-md">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm text-gray-600">
              <span className="font-semibold text-orange-600">AgoraLogom</span> - Yusuf Huseyinoglu sunar
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/auth/support" className="text-sm text-gray-600 hover:text-orange-600 transition-colors">
              Destek
            </Link>
            <Link href="/auth/login" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
              Giris
            </Link>
            <Link href="/auth/sign-up" className="text-sm text-gray-600 hover:text-orange-600 transition-colors">
              Kayit Ol
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description, color }: { icon: React.ReactNode; title: string; description: string; color: "yellow" | "orange" | "blue" | "cyan" }) {
  const colorClasses = {
    yellow: "bg-yellow-100 text-yellow-600 border-yellow-200 hover:border-yellow-400 hover:shadow-yellow-200/50",
    orange: "bg-orange-100 text-orange-600 border-orange-200 hover:border-orange-400 hover:shadow-orange-200/50",
    blue: "bg-blue-100 text-blue-600 border-blue-200 hover:border-blue-400 hover:shadow-blue-200/50",
    cyan: "bg-cyan-100 text-cyan-600 border-cyan-200 hover:border-cyan-400 hover:shadow-cyan-200/50",
  }

  const iconBgClasses = {
    yellow: "bg-yellow-200 text-yellow-700",
    orange: "bg-orange-200 text-orange-700",
    blue: "bg-blue-200 text-blue-700",
    cyan: "bg-cyan-200 text-cyan-700",
  }

  return (
    <div className={`p-6 rounded-2xl border-2 bg-white/80 backdrop-blur-sm transition-all duration-300 hover:shadow-xl ${colorClasses[color]}`}>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${iconBgClasses[color]}`}>
        {icon}
      </div>
      <h4 className="text-lg font-semibold mb-2 text-gray-800" style={{ fontFamily: 'var(--font-heading)' }}>
        {title}
      </h4>
      <p className="text-gray-600 text-sm">
        {description}
      </p>
    </div>
  )
}
