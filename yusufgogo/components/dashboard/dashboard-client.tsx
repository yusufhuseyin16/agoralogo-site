"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { User } from "@supabase/supabase-js"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "sonner"
import { Sparkles, Wand2, PenTool, LogOut, Plus, Folder, Clock, MessageCircle } from "lucide-react"
import AILogoGenerator from "@/components/editor/ai-logo-generator"
import ManualLogoEditor from "@/components/editor/manual-logo-editor"
import Link from "next/link"

interface Project {
  id: string
  name: string
  type: "ai" | "manual"
  data: Record<string, unknown>
  thumbnail_url: string | null
  created_at: string
  updated_at: string
}

interface Profile {
  id: string
  display_name: string | null
}

interface DashboardClientProps {
  user: User
  projects: Project[]
  profile: Profile | null
}

export default function DashboardClient({ user, projects, profile }: DashboardClientProps) {
  const [activeTab, setActiveTab] = useState("ai")
  const router = useRouter()
  const supabase = createClient()

  async function handleSignOut() {
    await supabase.auth.signOut()
    toast.success("Cikis yapildi")
    router.push("/auth/login")
    router.refresh()
  }

  const displayName = profile?.display_name || user.user_metadata?.display_name || user.email?.split("@")[0] || "Kullanici"

  return (
    <div className="min-h-screen flex flex-col">
      {/* Colorful Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 via-white to-blue-50" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-yellow-200/40 to-orange-200/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-200/40 to-cyan-200/40 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="w-full py-4 px-6 backdrop-blur-sm bg-white/70 border-b border-yellow-200/50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 via-orange-500 to-blue-500 flex items-center justify-center shadow-lg shadow-orange-300/50">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent" style={{ fontFamily: 'var(--font-heading)' }}>
                AgoraLogom
              </h1>
              <p className="text-xs text-orange-600/70">Yusuf Huseyinoglu sunar</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/auth/support">
              <Button variant="ghost" size="sm" className="gap-2 text-cyan-600 hover:text-cyan-700 hover:bg-cyan-50">
                <MessageCircle className="w-4 h-4" />
                Destek
              </Button>
            </Link>
            <span className="text-sm text-gray-600">
              Merhaba, <span className="text-orange-600 font-medium">{displayName}</span>
            </span>
            <Button variant="ghost" size="sm" onClick={handleSignOut} className="gap-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100">
              <LogOut className="w-4 h-4" />
              Cikis
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Welcome Section */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'var(--font-heading)' }}>
                Logo Tasarim Studyosu
              </h2>
              <p className="text-gray-600">
                AI ile otomatik olusturun veya kendiniz tasarlayin
              </p>
            </div>
          </div>

          {/* Editor Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full max-w-md grid-cols-2 h-12 bg-white/80 border-2 border-gray-200 p-1">
              <TabsTrigger 
                value="ai" 
                className="gap-2 text-sm data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-500 data-[state=active]:text-white data-[state=active]:shadow-lg"
              >
                <Wand2 className="w-4 h-4" />
                AI ile Olustur
              </TabsTrigger>
              <TabsTrigger 
                value="manual" 
                className="gap-2 text-sm data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-yellow-500 data-[state=active]:text-white data-[state=active]:shadow-lg"
              >
                <PenTool className="w-4 h-4" />
                Kendin Olustur
              </TabsTrigger>
            </TabsList>

            <TabsContent value="ai" className="space-y-6">
              <AILogoGenerator userId={user.id} />
            </TabsContent>

            <TabsContent value="manual" className="space-y-6">
              <ManualLogoEditor userId={user.id} />
            </TabsContent>
          </Tabs>

          {/* Projects Section */}
          <section className="pt-8 border-t border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold flex items-center gap-2 text-gray-800" style={{ fontFamily: 'var(--font-heading)' }}>
                <Folder className="w-5 h-5 text-yellow-500" />
                Projelerim
              </h3>
              <span className="text-sm text-gray-500 bg-yellow-100 px-3 py-1 rounded-full">
                {projects.length} proje
              </span>
            </div>

            {projects.length === 0 ? (
              <Card className="border-2 border-dashed border-gray-300 bg-white/50">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-100 to-orange-100 flex items-center justify-center mb-4">
                    <Plus className="w-8 h-8 text-orange-400" />
                  </div>
                  <p className="text-gray-500 text-center">
                    Henuz projeniz yok. Yukaridaki araclari kullanarak ilk logonuzu olusturun!
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("tr-TR", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })
  }

  return (
    <Card className="group border-2 border-gray-200 bg-white/80 hover:border-orange-300 hover:shadow-xl hover:shadow-orange-200/20 transition-all duration-300 cursor-pointer">
      <CardHeader className="p-4 pb-2">
        <div className="aspect-square bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl flex items-center justify-center overflow-hidden border border-gray-100">
          {project.thumbnail_url ? (
            <img
              src={project.thumbnail_url}
              alt={project.name}
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Sparkles className="w-12 h-12 text-orange-300" />
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-2">
        <CardTitle className="text-base truncate text-gray-800">{project.name}</CardTitle>
        <CardDescription className="flex items-center gap-2 mt-1 text-gray-500">
          {project.type === "ai" ? (
            <span className="flex items-center gap-1 text-blue-500">
              <Wand2 className="w-3 h-3" />
              AI
            </span>
          ) : (
            <span className="flex items-center gap-1 text-orange-500">
              <PenTool className="w-3 h-3" />
              Manuel
            </span>
          )}
          <span className="text-xs text-gray-300">|</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatDate(project.updated_at)}
          </span>
        </CardDescription>
      </CardContent>
    </Card>
  )
}
