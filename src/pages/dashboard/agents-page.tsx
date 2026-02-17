import { Bot, PhoneCall, Sparkles } from "lucide-react"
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const agentStats = [
  { label: "Agentes ativos", value: "12" },
  { label: "Treinos pendentes", value: "4" },
  { label: "Automação média", value: "78%" },
]

const agents = [
  {
    name: "Clara Concierge",
    role: "Suporte premium",
    status: "Ativo",
    calls: "38 ligações",
    score: "4,9",
  },
  {
    name: "Nina Vendas",
    role: "Pré-vendas",
    status: "Treinando",
    calls: "21 ligações",
    score: "4,7",
  },
  {
    name: "Atlas Cobrança",
    role: "Operação financeira",
    status: "Em revisão",
    calls: "12 ligações",
    score: "4,6",
  },
]

export default function AgentsPage() {
  return (
    <div className="space-y-8">
      <section className="grid gap-4 sm:grid-cols-3">
        {agentStats.map((stat) => (
          <Card key={stat.label} className="border-muted/60">
            <CardHeader>
              <CardDescription>
                {stat.label}
              </CardDescription>
              <CardTitle className="text-3xl">
                {stat.value}
              </CardTitle>
            </CardHeader>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>
                  Biblioteca de agentes
                </CardTitle>
                <CardDescription>
                  Controle de performance e contexto
                </CardDescription>
              </div>
              <Button size="sm">
                Criar agente
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>
                    Agente
                  </TableHead>
                  <TableHead>
                    Função
                  </TableHead>
                  <TableHead>
                    Status
                  </TableHead>
                  <TableHead>
                    Chamadas
                  </TableHead>
                  <TableHead>
                    Avaliação
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {agents.map((agent) => (
                  <TableRow key={agent.name}>
                    <TableCell className="font-medium">
                      {agent.name}
                    </TableCell>
                    <TableCell>
                      {agent.role}
                    </TableCell>
                    <TableCell>
                      <Badge variant={agent.status === "Ativo" ? "default" : "secondary"}>
                        {agent.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {agent.calls}
                    </TableCell>
                    <TableCell>
                      {agent.score}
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
              Ações rápidas
            </CardTitle>
            <CardDescription>
              Otimize seus agentes agora
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-2xl border bg-background p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Bot className="size-4 text-primary" />
                <span>
                  Ajustar personalidade
                </span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Calibre tom, ritmo e empatia.
              </p>
            </div>
            <div className="rounded-2xl border bg-background p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <PhoneCall className="size-4 text-primary" />
                <span>
                  Revisar ligações críticas
                </span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Escute amostras e ajuste scripts.
              </p>
            </div>
            <div className="rounded-2xl border bg-background p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Sparkles className="size-4 text-primary" />
                <span>
                  Treinar novo skillset
                </span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Suba novas intenções com segurança.
              </p>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">
              Abrir estúdio
            </Button>
          </CardFooter>
        </Card>
      </section>
    </div>
  )
}
