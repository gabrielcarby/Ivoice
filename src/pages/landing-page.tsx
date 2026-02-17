import {
  Activity,
  Bot,
  Globe,
  Headset,
  Phone,
  Rocket,
  Settings,
  Shield,
  Sparkles,
  Workflow,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"

const heroHighlights = [
  { label: "Latência ultra baixa", value: "110ms" },
  { label: "Chamadas simultâneas", value: "12.4k" },
  { label: "Retenção média", value: "96%" },
]

const capabilityPillars = [
  {
    title: "Voz natural e adaptativa",
    description: "Ajuste emoção, intenção e ritmo da conversa em tempo real.",
    icon: Sparkles,
  },
  {
    title: "Orquestração inteligente",
    description: "Fluxos com fallback humano, roteamento e automação com contexto.",
    icon: Workflow,
  },
  {
    title: "Compliance de ponta",
    description: "Criptografia, logs auditáveis e isolamento por workspace.",
    icon: Shield,
  },
  {
    title: "Presença global",
    description: "Infraestrutura distribuída com baixa latência em qualquer região.",
    icon: Globe,
  },
]

const buildSteps = [
  {
    title: "Defina o papel do agente",
    description: "Objetivo, tom e perfil de cliente alinhados ao seu negócio.",
    icon: Bot,
  },
  {
    title: "Conecte sistemas críticos",
    description: "Integre CRM, agenda, pagamentos e dados proprietários.",
    icon: Settings,
  },
  {
    title: "Teste e publique",
    description: "Simule ligações reais e publique o agente com um clique.",
    icon: Rocket,
  },
]

const useCases = [
  {
    value: "atendimento",
    label: "Atendimento",
    title: "Suporte contínuo com empatia",
    description: "Resolução em 1ª chamada com handoff inteligente para humanos.",
    bullets: ["Triagem automática", "Resumo da conversa", "Escala global"],
  },
  {
    value: "vendas",
    label: "Vendas",
    title: "Qualificação e conversão 24/7",
    description: "Agentes que entendem contexto e atualizam CRM automaticamente.",
    bullets: ["Roteiros dinâmicos", "Agendamento automático", "Follow-up"],
  },
  {
    value: "operacoes",
    label: "Operações",
    title: "Processos críticos sem fricção",
    description: "Cobrança, confirmações e alertas com segurança total.",
    bullets: ["Confirmações", "Alertas críticos", "Integrações"],
  },
]

const realtimeMetrics = [
  { label: "Sentimento médio", value: "+32" },
  { label: "Crescimento de volume", value: "+68%" },
  { label: "Taxa de automação", value: "74%" },
  { label: "NPS pós-chamada", value: "92" },
]

const plans = [
  {
    name: "Launch",
    price: "R$ 990",
    description: "Para validar seu agente em produção.",
    features: ["2 agentes", "15 números", "Painel em tempo real"],
  },
  {
    name: "Momentum",
    price: "R$ 3.400",
    description: "Times em crescimento com alto volume.",
    features: ["8 agentes", "60 números", "Alertas inteligentes"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Sob consulta",
    description: "Operações críticas com customização total.",
    features: ["Agentes ilimitados", "SLA dedicado", "Compliance avançado"],
  },
]

const heroImage =
  "https://images.pexels.com/photos/17483910/pexels-photo-17483910.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"

type LandingPageProps = {
  onEnter: () => void
}

export default function LandingPage({ onEnter }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Headset className="size-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">
                Voxa Nova
              </p>
              <p className="text-xs text-muted-foreground">
                SaaS para agentes de voz em tempo real
              </p>
            </div>
            <Badge variant="secondary" className="hidden md:inline-flex">
              Acesso antecipado
            </Badge>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a className="transition hover:text-foreground" href="#plataforma">
              Plataforma
            </a>
            <a className="transition hover:text-foreground" href="#studio">
              Studio
            </a>
            <a className="transition hover:text-foreground" href="#operacao">
              Operação
            </a>
            <a className="transition hover:text-foreground" href="#precos">
              Preços
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={onEnter}>
              Entrar
            </Button>
            <Button>
              Criar agente
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute -left-32 top-0 size-80 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -bottom-40 right-0 size-96 rounded-full bg-accent/30 blur-3xl" />
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative z-10 flex flex-col gap-6">
              <Badge variant="outline" className="w-fit border-primary/30 bg-background/70">
                Voz humana com inteligência temporal
              </Badge>
              <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
                Crie agentes de voz que soam reais, escalam rápido e operam ao vivo
              </h1>
              <p className="text-lg text-muted-foreground">
                Modele personalidades, conecte dados sensíveis e entregue conversas naturais em escala global.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button size="lg">
                  Abrir laboratório
                </Button>
                <Button size="lg" variant="outline">
                  Ver demo guiada
                </Button>
              </div>
              <div className="grid gap-4 rounded-3xl border bg-background/70 p-6 shadow-lg backdrop-blur">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <Phone className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">
                      Chamada em andamento
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Agente realizou onboarding de cliente premium
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      Estabilidade de voz
                    </span>
                    <span>
                      92%
                    </span>
                  </div>
                  <Progress value={92} />
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {heroHighlights.map((highlight) => (
                    <div key={highlight.label} className="rounded-2xl border bg-muted/40 px-4 py-3">
                      <p className="text-sm font-semibold">
                        {highlight.value}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {highlight.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="relative z-10 flex flex-col gap-6">
              <div className="relative overflow-hidden rounded-3xl border bg-background/80 shadow-2xl backdrop-blur">
                <img
                  src={heroImage}
                  alt="Ondas digitais e inteligência artificial"
                  className="h-72 w-full object-cover"
                />
                <div className="absolute left-6 top-6 rounded-2xl border bg-background/80 px-4 py-3 text-xs text-muted-foreground shadow-sm backdrop-blur">
                  <p className="font-semibold text-foreground">
                    Voxa Pulse 2.0
                  </p>
                  <p>
                    Ajuste de emoção em tempo real
                  </p>
                </div>
                <div className="absolute bottom-6 right-6 rounded-2xl border bg-background/80 px-4 py-3 text-xs text-muted-foreground shadow-sm backdrop-blur">
                  <p className="font-semibold text-foreground">
                    128 regiões ativas
                  </p>
                  <p>
                    Fallback humano imediato
                  </p>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-primary/20 bg-card/80 shadow-lg backdrop-blur">
                  <CardHeader>
                    <CardTitle>
                      Latência por região
                    </CardTitle>
                    <CardDescription>
                      Monitoramento em tempo real
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        América Latina
                      </span>
                      <span>
                        118ms
                      </span>
                    </div>
                    <Progress value={86} />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        Europa
                      </span>
                      <span>
                        102ms
                      </span>
                    </div>
                    <Progress value={92} />
                  </CardContent>
                </Card>
                <Card className="border-muted/50 bg-card/80">
                  <CardHeader>
                    <CardTitle>
                      Estabilidade da voz
                    </CardTitle>
                    <CardDescription>
                      Equilíbrio automático
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Activity className="size-4 text-primary" />
                      <span>
                        Ajuste dinâmico de tom
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Sparkles className="size-4 text-primary" />
                      <span>
                        Emoção calibrada
                      </span>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        Expressividade
                      </span>
                      <span>
                        88%
                      </span>
                    </div>
                    <Progress value={88} />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section id="plataforma" className="border-b bg-muted/10">
          <div className="mx-auto w-full max-w-6xl px-6 py-16">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="space-y-3">
                <Badge variant="outline">
                  Plataforma inteligente
                </Badge>
                <h2 className="text-3xl font-semibold">
                  Um motor completo para criar agentes de voz com precisão
                </h2>
                <p className="text-muted-foreground">
                  Controle fluxo, dados, e governança com uma experiência visual e flexível.
                </p>
              </div>
              <Button variant="outline">
                Agendar conversa
              </Button>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {capabilityPillars.map((pillar) => (
                <Card key={pillar.title} className="border-muted/60 bg-card/80">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>
                        {pillar.title}
                      </CardTitle>
                      <pillar.icon className="size-5 text-primary" />
                    </div>
                    <CardDescription>
                      {pillar.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="studio" className="border-b">
          <div className="mx-auto w-full max-w-6xl px-6 py-16">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="space-y-6">
                <Badge variant="secondary">
                  Studio de criação
                </Badge>
                <h2 className="text-3xl font-semibold">
                  Construa agentes com etapas claras e instantâneas
                </h2>
                <p className="text-muted-foreground">
                  Visualize a jornada, conecte sistemas, e publique conversas que soam humanas.
                </p>
                <div className="space-y-4">
                  {buildSteps.map((step, index) => (
                    <div key={step.title} className="flex gap-4 rounded-2xl border bg-card/80 p-4">
                      <div className="flex size-11 items-center justify-center rounded-full bg-primary/15 text-primary">
                        {index + 1}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">
                          {step.title}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Card className="border-primary/10 bg-card/90 shadow-lg">
                <CardHeader>
                  <CardTitle>
                    Voice Builder
                  </CardTitle>
                  <CardDescription>
                    Configure cada detalhe da conversa em tempo real.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <p className="text-sm font-medium">
                      Nome do agente
                    </p>
                    <Input placeholder="Ex: Concierge Enterprise" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium">
                      Primeira fala
                    </p>
                    <Textarea placeholder="Olá! Sou a IA da Voxa. Posso ajudar agora?" />
                  </div>
                  <div className="grid gap-3 rounded-2xl border bg-muted/30 p-4">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        Expressividade
                      </span>
                      <span>
                        89%
                      </span>
                    </div>
                    <Progress value={89} />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        Consistência
                      </span>
                      <span>
                        81%
                      </span>
                    </div>
                    <Progress value={81} />
                  </div>
                  <div className="rounded-2xl border bg-background/80 p-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Bot className="size-4 text-primary" />
                      <span>
                        Preview ao vivo disponível
                      </span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Activity className="size-4 text-primary" />
                    <span>
                      Sandbox ativo
                    </span>
                  </div>
                  <Button>
                    Publicar
                  </Button>
                </CardFooter>
              </Card>
            </div>
            <div className="mt-12">
              <Card className="border-primary/15 bg-background/80">
                <CardHeader>
                  <CardTitle>
                    Jornadas com foco total
                  </CardTitle>
                  <CardDescription>
                    Casos de uso prontos para iniciar rapidamente.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="atendimento">
                    <TabsList className="grid w-full grid-cols-3">
                      {useCases.map((useCase) => (
                        <TabsTrigger key={useCase.value} value={useCase.value}>
                          {useCase.label}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                    {useCases.map((useCase) => (
                      <TabsContent key={useCase.value} value={useCase.value} className="space-y-4">
                        <div>
                          <h3 className="text-lg font-semibold">
                            {useCase.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {useCase.description}
                          </p>
                        </div>
                        <div className="grid gap-3 md:grid-cols-3">
                          {useCase.bullets.map((bullet) => (
                            <div key={bullet} className="rounded-2xl border bg-muted/40 p-4 text-sm">
                              <div className="flex items-center gap-2">
                                <Sparkles className="size-4 text-primary" />
                                <span>
                                  {bullet}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </TabsContent>
                    ))}
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="operacao" className="border-b bg-muted/10">
          <div className="mx-auto w-full max-w-6xl px-6 py-16">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-6">
                <Badge variant="outline">
                  Operação em tempo real
                </Badge>
                <h2 className="text-3xl font-semibold">
                  Controle de ponta a ponta em cada ligação
                </h2>
                <p className="text-muted-foreground">
                  Alertas inteligentes, indicadores de voz e insights de performance para o time inteiro.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {realtimeMetrics.map((metric) => (
                    <Card key={metric.label} className="border-muted/60 bg-card/80">
                      <CardHeader>
                        <CardTitle>
                          {metric.value}
                        </CardTitle>
                        <CardDescription>
                          {metric.label}
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </div>
              <Card className="bg-primary text-primary-foreground shadow-xl">
                <CardHeader>
                  <CardTitle>
                    Painel de operações ao vivo
                  </CardTitle>
                  <CardDescription className="text-primary-foreground/80">
                    Tudo o que importa, em tempo real.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span>
                        Taxa de resolução
                      </span>
                      <span>
                        78%
                      </span>
                    </div>
                    <Progress value={78} className="bg-primary-foreground/20" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span>
                        Conversas humanas
                      </span>
                      <span>
                        18%
                      </span>
                    </div>
                    <Progress value={18} className="bg-primary-foreground/20" />
                  </div>
                  <Separator className="bg-primary-foreground/30" />
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Activity className="size-4" />
                      <span>
                        Alertas inteligentes por SLA
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Sparkles className="size-4" />
                      <span>
                        Ajuste automático de voz
                      </span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="secondary" className="w-full">
                    Abrir centro de comando
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>

        <section id="precos" className="border-b">
          <div className="mx-auto w-full max-w-6xl px-6 py-16">
            <div className="space-y-4 text-center">
              <Badge variant="outline" className="mx-auto">
                Planos flexíveis
              </Badge>
              <h2 className="text-3xl font-semibold">
                Escale no seu ritmo, com previsibilidade
              </h2>
              <p className="text-muted-foreground">
                Combine volume, canais, e governança com transparência total.
              </p>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {plans.map((plan) => (
                <Card
                  key={plan.name}
                  className={plan.highlighted ? "border-primary shadow-xl" : "border-muted/60"}
                >
                  <CardHeader>
                    <CardTitle>
                      {plan.name}
                    </CardTitle>
                    <CardDescription>
                      {plan.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-3xl font-semibold">
                      {plan.price}
                    </p>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      {plan.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <Sparkles className="size-4 text-primary" />
                          <span>
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full" variant={plan.highlighted ? "default" : "outline"}>
                      Selecionar plano
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="mx-auto w-full max-w-6xl px-6 py-16">
            <div className="grid gap-10 rounded-3xl border bg-card p-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-4">
                <Badge variant="secondary">
                  Pronto para lançar
                </Badge>
                <h2 className="text-3xl font-semibold">
                  Coloque seu agente de voz no ar ainda hoje
                </h2>
                <p className="text-muted-foreground">
                  Acelere seu lançamento com templates, integrações e monitoramento ao vivo.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button size="lg">
                    Criar agente
                  </Button>
                  <Button size="lg" variant="outline">
                    Falar com especialista
                  </Button>
                </div>
              </div>
              <div className="space-y-4 rounded-2xl border bg-muted/30 p-6">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <Phone className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">
                      Status do agente
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Publicado há 2 horas
                    </p>
                  </div>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span>
                      Chamadas concluídas
                    </span>
                    <span className="font-semibold">
                      412
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>
                      Conversões
                    </span>
                    <span className="font-semibold">
                      76
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>
                      Satisfação
                    </span>
                    <span className="font-semibold">
                      98%
                    </span>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  Ver relatório completo
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
