import { Outlet, createRootRoute } from "@tanstack/react-router"
import { ThemeProvider, useTheme } from "@/components/theme-provider"
import { Button } from "@workspace/ui/components/button"
import { Toaster } from "@workspace/ui/components/sonner"

export const Route = createRootRoute({
  component: RootComponent,
  errorComponent: RootError,
})

function RootError({ error }: { error: unknown }) {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-3 p-6 text-center">
      <h1 className="font-heading text-lg font-semibold">
        Une erreur est survenue
      </h1>
      <p className="max-w-md text-sm text-muted-foreground">
        {error instanceof Error ? error.message : "Erreur inattendue."}
      </p>
      <Button onClick={() => window.location.reload()}>
        Recharger la page
      </Button>
    </div>
  )
}

function RootComponent() {
  return (
    <ThemeProvider>
      <Outlet />
      <ThemedToaster />
    </ThemeProvider>
  )
}

function ThemedToaster() {
  const { theme } = useTheme()

  return <Toaster theme={theme} position="top-right" />
}
