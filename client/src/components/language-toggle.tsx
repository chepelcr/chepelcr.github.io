import { Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useLanguage } from "@/contexts/language-context"

export function LanguageToggle() {
  const { t, language, setLanguage } = useLanguage()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="icon"
          className="relative w-10 h-10 rounded-full border-0 bg-transparent text-on-surface-variant shadow-none hover:bg-[color-mix(in_oklab,var(--on-surface)_8%,transparent)] hover:text-on-surface"
        >
          <Globe className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">{t("nav.toggleLanguage")}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-0 rounded-2xl border-0 bg-surface-high p-1.5 shadow-[var(--elevation-2)]">
        <DropdownMenuItem 
          onClick={() => setLanguage("es")}
          className={`cursor-pointer rounded-xl flex items-center gap-2 focus:bg-secondary-container focus:text-secondary-container-foreground ${
            language === "es" ? "bg-secondary-container text-secondary-container-foreground font-semibold" : ""
          }`}
        >
          <span>🇪🇸</span>
          <span>Español</span>
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => setLanguage("en")}
          className={`cursor-pointer rounded-xl flex items-center gap-2 focus:bg-secondary-container focus:text-secondary-container-foreground ${
            language === "en" ? "bg-secondary-container text-secondary-container-foreground font-semibold" : ""
          }`}
        >
          <span>🇺🇸</span>
          <span>English</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}