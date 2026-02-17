import { Activity, Phone, PhoneCall } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const callMetrics = [
  { label: "Chamadas hoje", value: "1.284" },
  { label: "Tempo médio", value: "04:32" },
  { label: "SLA atendido", value: "92%" },
]

const callLog = [
  {
    customer: "Helena Sousa",
    agent: "Clara Concierge",
    status: "Resolvido",
    duration: "06:42",
    sentiment: "Positivo",
  },
  {
    customer: "Leonardo Matos",
    agent: "Nina Vendas",
    status: "Agendado",
    duration: "04:18",
    sentiment: "Neutro",
  },
  {
    customer: "Grupo Alvorada",
    agent: "Atlas Cobrança",
    status: "Em negociação",
    duration: "09:05",
    sentiment: "Sensível",
  },
  {
    customer: "Carolina Freitas",
    agent: "Clara Concierge",
    status: "Resolvido",
    duration: "03:24",
    sentiment: "Positivo",
  },
]

export default function CallsPage() {
  return (
    <div className="space-y-8">
      <section className="grid gap-4 sm:grid-cols-3">
        {callMetrics.map((metric) => (
          <Card key={metric.label} className="border-muted/60">
            <CardHeader>
              <CardDescription>
                {metric.label}
              </CardDescription>
              <CardTitle className="text-3xl">
                {metric.value}
              </CardTitle>
            </CardHeader>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>
                  Monitoramento de chamadas
                </CardTitle>
                <CardDescription>
                  Acompanhe o status em tempo real
                </CardDescription>
              </div>
              <Button size="sm" variant="outline">
                Exportar log
              </Button>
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
                    Status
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
                {callLog.map((call) => (
                  <TableRow key={`${call.customer}-${call.duration}`}>
                    <TableCell className="font-medium">
                      {call.customer}
                    </TableCell>
                    <TableCell>
                      {call.agent}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {call.status}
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

        <Card className="bg-muted/20">
          <CardHeader>
            <CardTitle>
              Alertas inteligentes
            </CardTitle>
            <CardDescription>
              Insights críticos para o time
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-2xl border bg-background p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <PhoneCall className="size-4 text-primary" />
                <span>
                  12 chamadas em espera
                </span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Priorize clientes premium agora.
              </p>
            </div>
            <div className="rounded-2xl border bg-background p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Phone className="size-4 text-primary" />
                <span>
                  Latência média 120ms
                </span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Região América Latina otimizada.
              </p>
            </div>
            <div className="rounded-2xl border bg-background p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Activity className="size-4 text-primary" />
                <span>
                  SLA crítico em 2 contas
                </span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Acione equipe humana dedicada.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
