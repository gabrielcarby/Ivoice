import { useState } from "react"
import DashboardPage from "@/pages/dashboard-page"
import LandingPage from "@/pages/landing-page"

export default function App() {
  const [activeView, setActiveView] = useState<"landing" | "dashboard">("landing")

  return (
    <div className="min-h-screen bg-background text-foreground">
      {activeView === "landing" ? (
        <LandingPage onEnter={() => setActiveView("dashboard")} />
      ) : (
        <DashboardPage onBack={() => setActiveView("landing")} />
      )}
    </div>
  )
}
