import { Moon, Sun, Monitor } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useTheme } from "@/components/theme-provider"
import { useLanguage } from "@/contexts/language-context"

export function ThemeToggle() {
  const { setTheme, theme } = useTheme()
  const { t } = useLanguage()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="icon"
          className="relative w-10 h-10 rounded-full border-0 bg-transparent text-on-surface-variant shadow-none hover:bg-[color-mix(in_oklab,var(--on-surface)_8%,transparent)] hover:text-on-surface"
        >
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">{t("nav.toggleTheme")}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-0 rounded-2xl border-0 bg-surface-high p-1.5 shadow-[var(--elevation-2)]">
        <DropdownMenuItem 
          onClick={() => theme !== "light" && setTheme("light")}
          className={`cursor-pointer rounded-xl flex items-center gap-2 focus:bg-secondary-container focus:text-secondary-container-foreground ${
            theme === "light" ? "bg-secondary-container text-secondary-container-foreground font-semibold" : ""
          }`}
        >
          <Sun className="h-4 w-4" />
          <span>{t("theme.light")}</span>
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => theme !== "dark" && setTheme("dark")}
          className={`cursor-pointer rounded-xl flex items-center gap-2 focus:bg-secondary-container focus:text-secondary-container-foreground ${
            theme === "dark" ? "bg-secondary-container text-secondary-container-foreground font-semibold" : ""
          }`}
        >
          <Moon className="h-4 w-4" />
          <span>{t("theme.dark")}</span>
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => theme !== "system" && setTheme("system")}
          className={`cursor-pointer rounded-xl flex items-center gap-2 focus:bg-secondary-container focus:text-secondary-container-foreground ${
            theme === "system" ? "bg-secondary-container text-secondary-container-foreground font-semibold" : ""
          }`}
        >
          <Monitor className="h-4 w-4" />
          <span>{t("theme.system")}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}