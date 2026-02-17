import { Users } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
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

const teamMembers = [
  { name: "Marina Lopes", role: "Head de Operações", status: "Online" },
  { name: "Gabriel Dias", role: "Supervisor de Qualidade", status: "Em call" },
  { name: "Laura Campos", role: "Analista de Voz", status: "Online" },
  { name: "Rafael Costa", role: "Especialista IA", status: "Offline" },
]

const invites = [
  { name: "Tiago Santos", role: "Analista de QA" },
  { name: "Bianca Lima", role: "Product Ops" },
]

export default function TeamPage() {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>
                  Time operacional
                </CardTitle>
                <CardDescription>
                  Pessoas conectadas ao dia a dia
                </CardDescription>
              </div>
              <Button size="sm">
                Convidar pessoas
              </Button>
            </div>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            {teamMembers.map((member) => (
              <div key={member.name} className="flex items-center gap-3 rounded-2xl border bg-muted/20 p-4">
                <Avatar>
                  <AvatarFallback>
                    {member.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm font-semibold">
                    {member.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {member.role}
                  </p>
                </div>
                <Badge variant={member.status === "Online" ? "default" : "secondary"}>
                  {member.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-muted/20">
          <CardHeader>
            <CardTitle>
              Convites pendentes
            </CardTitle>
            <CardDescription>
              Integre novas pessoas rapidamente
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {invites.map((invite) => (
              <div key={invite.name} className="rounded-2xl border bg-background p-4">
                <p className="text-sm font-semibold">
                  {invite.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {invite.role}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <Button size="sm" variant="outline">
                    Reenviar
                  </Button>
                  <Button size="sm">
                    Aprovar
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
          <CardFooter>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Users className="size-4 text-primary" />
              <span>
                18 pessoas ativas no workspace
              </span>
            </div>
          </CardFooter>
        </Card>
      </section>
    </div>
  )
}
