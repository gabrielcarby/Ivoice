import { useState, type ComponentType } from "react"
import {
  Activity,
  Bell,
  Bot,
  Headset,
  LogOut,
  PhoneCall,
  Settings,
  Users,
  Workflow,
} from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import AgentsPage from "@/pages/dashboard/agents-page"
import CallsPage from "@/pages/dashboard/calls-page"
import FlowsPage from "@/pages/dashboard/flows-page"
import OverviewPage from "@/pages/dashboard/overview-page"
import SettingsPage from "@/pages/dashboard/settings-page"
import TeamPage from "@/pages/dashboard/team-page"

const navigationItems = [
  { id: "overview", label: "Visão geral", icon: Activity },
  { id: "agents", label: "Agentes", icon: Bot },
  { id: "calls", label: "Chamadas", icon: PhoneCall },
  { id: "team", label: "Equipe", icon: Users },
  { id: "flows", label: "Fluxos", icon: Workflow },
  { id: "settings", label: "Configurações", icon: Settings },
] as const

type DashboardSection = (typeof navigationItems)[number]["id"]

type DashboardSectionConfig = {
  title: string
  description: string
  component: ComponentType
}

const sectionConfig: Record<DashboardSection, DashboardSectionConfig> = {
  overview: {
    title: "Visão geral",
    description: "Panorama ao vivo da operação",
    component: OverviewPage,
  },
  agents: {
    title: "Agentes",
    description: "Gerencie agentes, treinamentos e performance",
    component: AgentsPage,
  },
  calls: {
    title: "Chamadas",
    description: "Logs em tempo real e alertas críticos",
    component: CallsPage,
  },
  team: {
    title: "Equipe",
    description: "Times conectados ao atendimento",
    component: TeamPage,
  },
  flows: {
    title: "Fluxos",
    description: "Orquestração e automações ativas",
    component: FlowsPage,
  },
  settings: {
    title: "Configurações",
    description: "Governança, segurança e preferências",
    component: SettingsPage,
  },
}

type DashboardPageProps = {
  onBack: () => void
}

export default function DashboardPage({ onBack }: DashboardPageProps) {
  const [activeSection, setActiveSection] = useState<DashboardSection>("overview")
  const ActivePage = sectionConfig[activeSection].component

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 flex-col border-r bg-muted/10 px-6 py-8 lg:flex">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Headset className="size-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">
                Voxa Nova
              </p>
              <p className="text-xs text-muted-foreground">
                Workspace Alpha
              </p>
            </div>
          </div>
          <Separator className="my-6" />
          <nav className="flex flex-1 flex-col gap-1">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${
                  activeSection === item.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted/40 hover:text-foreground"
                }`}
              >
                <item.icon className="size-4" />
                <span>
                  {item.label}
                </span>
              </button>
            ))}
          </nav>
          <div className="space-y-3">
            <Button className="w-full">
              Novo agente
            </Button>
            <Button variant="outline" className="w-full" onClick={onBack}>
              Voltar ao site
            </Button>
          </div>
        </aside>

        <div className="flex flex-1 flex-col">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b px-6 py-4">
            <div>
              <p className="text-sm text-muted-foreground">
                {sectionConfig[activeSection].description}
              </p>
              <h1 className="text-2xl font-semibold">
                {sectionConfig[activeSection].title}
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Input className="w-64" placeholder="Buscar conversas, agentes..." />
              </div>
              <Button size="icon" variant="outline">
                <Bell className="size-4" />
              </Button>
              <Button size="icon" variant="outline">
                <LogOut className="size-4" />
              </Button>
              <Avatar>
                <AvatarFallback>
                  VS
                </AvatarFallback>
              </Avatar>
            </div>
          </header>

          <main className="flex-1 space-y-8 px-6 py-8">
            <ActivePage />
          </main>
        </div>
      </div>
    </div>
  )
}
