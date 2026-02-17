import { Settings, Shield } from "lucide-react"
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
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>
              Identidade do workspace
            </CardTitle>
            <CardDescription>
              Ajuste informações principais
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-medium">
                Nome do workspace
              </p>
              <Input defaultValue="Workspace Alpha" />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">
                Domínio personalizado
              </p>
              <Input defaultValue="alpha.voxanova.ai" />
            </div>
            <Separator />
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">
                    Alertas de SLA
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Receba avisos críticos em tempo real
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">
                    Modo seguro
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Aprovação humana para fluxos sensíveis
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button>
              Salvar alterações
            </Button>
          </CardFooter>
        </Card>

        <Card className="bg-muted/20">
          <CardHeader>
            <CardTitle>
              Segurança e acesso
            </CardTitle>
            <CardDescription>
              Controle de compliance e permissões
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-2xl border bg-background p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Shield className="size-4 text-primary" />
                  <span>
                    SSO corporativo
                  </span>
                </div>
                <Badge variant="secondary">
                  Ativo
                </Badge>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Conectado ao provedor Okta.
              </p>
            </div>
            <div className="rounded-2xl border bg-background p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Settings className="size-4 text-primary" />
                  <span>
                    Políticas avançadas
                  </span>
                </div>
                <Badge variant="outline">
                  Revisar
                </Badge>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                3 itens aguardando validação.
              </p>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">
              Abrir console de segurança
            </Button>
          </CardFooter>
        </Card>
      </section>
    </div>
  )
}
