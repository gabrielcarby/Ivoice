import { Workflow } from "lucide-react"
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

const workflows = [
  {
    name: "Onboarding premium",
    status: "Em execução",
    completion: 72,
    lastUpdate: "Há 12 min",
  },
  {
    name: "Cobrança inteligente",
    status: "Revisão",
    completion: 54,
    lastUpdate: "Há 1 h",
  },
  {
    name: "Suporte 24/7",
    status: "Publicado",
    completion: 93,
    lastUpdate: "Há 3 h",
  },
]

export default function FlowsPage() {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>
                  Fluxos automatizados
                </CardTitle>
                <CardDescription>
                  Orquestrações que movem a operação
                </CardDescription>
              </div>
              <Button size="sm">
                Novo fluxo
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {workflows.map((workflow) => (
              <div key={workflow.name} className="rounded-2xl border bg-muted/20 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">
                      {workflow.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {workflow.lastUpdate}
                    </p>
                  </div>
                  <Badge variant={workflow.status === "Publicado" ? "default" : "secondary"}>
                    {workflow.status}
                  </Badge>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      Progresso
                    </span>
                    <span>
                      {workflow.completion}%
                    </span>
                  </div>
                  <Progress value={workflow.completion} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-muted/20">
          <CardHeader>
            <CardTitle>
              Checklist do fluxo
            </CardTitle>
            <CardDescription>
              Garanta qualidade antes de publicar
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {["Revisar intents críticas", "Testar fallback humano", "Validar compliance"].map((item) => (
              <div key={item} className="rounded-2xl border bg-background p-4 text-sm">
                <div className="flex items-center gap-2">
                  <Workflow className="size-4 text-primary" />
                  <span>
                    {item}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">
              Abrir checklist
            </Button>
          </CardFooter>
        </Card>
      </section>
    </div>
  )
}
