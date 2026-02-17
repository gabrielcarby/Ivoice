import { Activity, Bot, Phone, PhoneCall, Users, Workflow } from "lucide-react"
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
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const statCards = [
  {
    title: "Chamadas ativas",
    value: "248",
    trend: "+18%",
    description: "Últimas 24 horas",
  },
  {
    title: "Taxa de automação",
    value: "76%",
    trend: "+9%",
    description: "Agentes concluíram",
  },
  {
    title: "Satisfação",
    value: "4,8/5",
    trend: "+0,4",
    description: "Após atendimento",
  },
  {
    title: "Receita assistida",
    value: "R$ 124k",
    trend: "+22%",
    description: "Conversões diretas",
  },
]

const activeAgents = [
  {
    name: "Clara Concierge",
    status: "Em atendimento",
    calls: "38 ligações",
    mood: "Confiante",
  },
  {
    name: "Atlas Cobrança",
    status: "Fila crítica",
    calls: "12 ligações",
    mood: "Objetivo",
  },
  {
    name: "Nina Vendas",
    status: "Follow-ups",
    calls: "21 ligações",
    mood: "Empática",
  },
]

const liveSignals = [
  { label: "Consistência de voz", value: 92 },
  { label: "Cobertura de intenção", value: 84 },
  { label: "Tempo médio", value: 68 },
]

const recentCalls = [
  {
    customer: "Helena Sousa",
    agent: "Clara Concierge",
    result: "Resolvido",
    duration: "06:42",
    sentiment: "Positivo",
  },
  {
    customer: "Leonardo Matos",
    agent: "Nina Vendas",
    result: "Agendado",
    duration: "04:18",
    sentiment: "Neutro",
  },
  {
    customer: "Grupo Alvorada",
    agent: "Atlas Cobrança",
    result: "Em negociação",
    duration: "09:05",
    sentiment: "Sensível",
  },
  {
    customer: "Carolina Freitas",
    agent: "Clara Concierge",
    result: "Resolvido",
    duration: "03:24",
    sentiment: "Positivo",
  },
]

export default function OverviewPage() {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <Card className="border-primary/20 bg-gradient-to-br from-primary/10 via-background to-background">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>
                  Operação ao vivo
                </CardTitle>
                <CardDescription>
                  Monitoramento de conversas em tempo real
                </CardDescription>
              </div>
              <Badge variant="secondary">
                3 agentes ativos
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {statCards.map((stat) => (
                <div key={stat.title} className="rounded-2xl border bg-background/80 p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">
                        {stat.title}
                      </p>
                      <p className="text-2xl font-semibold">
                        {stat.value}
                      </p>
                    </div>
                    <Badge variant="outline">
                      {stat.trend}
                    </Badge>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Button>
                Ver playbook
              </Button>
              <Button variant="outline">
                Agendar revisão
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              Sinais ao vivo
            </CardTitle>
            <CardDescription>
              Indicadores críticos por agente
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {liveSignals.map((signal) => (
              <div key={signal.label} className="space-y-2">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>
                    {signal.label}
                  </span>
                  <span>
                    {signal.value}%
                  </span>
                </div>
                <Progress value={signal.value} />
              </div>
            ))}
            <div className="rounded-2xl border bg-muted/40 p-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <Phone className="size-4 text-primary" />
                <span>
                  9 chamadas aguardando agente humano
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
        <Card>
          <CardHeader>
            <CardTitle>
              Agentes em destaque
            </CardTitle>
            <CardDescription>
              Performance e status
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeAgents.map((agent) => (
              <div key={agent.name} className="rounded-2xl border bg-muted/20 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">
                      {agent.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {agent.calls}
                    </p>
                  </div>
                  <Badge variant="secondary">
                    {agent.status}
                  </Badge>
                </div>
                <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <Bot className="size-4 text-primary" />
                  <span>
                    Tom: {agent.mood}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">
              Ver todos os agentes
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>
                  Últimas conversas
                </CardTitle>
                <CardDescription>
                  Log de ligações recentes
                </CardDescription>
              </div>
              <Badge variant="outline">
                Atualizado há 2 min
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>
                    Cliente
                  </TableHead>
                  <TableHead>
                    Agente
                  </TableHead>
                  <TableHead>
                    Resultado
                  </TableHead>
                  <TableHead>
                    Duração
                  </TableHead>
                  <TableHead>
                    Sentimento
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentCalls.map((call) => (
                  <TableRow key={`${call.customer}-${call.duration}`}>
                    <TableCell>
                      {call.customer}
                    </TableCell>
                    <TableCell>
                      {call.agent}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {call.result}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {call.duration}
                    </TableCell>
                    <TableCell>
                      {call.sentiment}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>
              Experiência do cliente
            </CardTitle>
            <CardDescription>
              Destaques do dia
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border bg-muted/30 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Activity className="size-4 text-primary" />
                <span>
                  SLA mantido em 92%
                </span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Apenas 3% das chamadas precisaram de intervenção humana.
              </p>
            </div>
            <div className="rounded-2xl border bg-muted/30 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Users className="size-4 text-primary" />
                <span>
                  14 novos clientes ativados
                </span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Conversões completadas pelo agente Nina Vendas.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-primary text-primary-foreground">
          <CardHeader>
            <CardTitle>
              Centro de comando
            </CardTitle>
            <CardDescription className="text-primary-foreground/80">
              Ações rápidas para o time
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-4 text-sm">
              <div className="flex items-center gap-2">
                <Workflow className="size-4" />
                <span>
                  Ajustar scripts prioritários
                </span>
              </div>
            </div>
            <div className="rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-4 text-sm">
              <div className="flex items-center gap-2">
                <PhoneCall className="size-4" />
                <span>
                  Revisar chamadas sensíveis
                </span>
              </div>
            </div>
            <div className="rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-4 text-sm">
              <div className="flex items-center gap-2">
                <Bot className="size-4" />
                <span>
                  Treinar novo agente premium
                </span>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="secondary" className="w-full">
              Abrir workflow
            </Button>
          </CardFooter>
        </Card>
      </section>
    </div>
  )
}
