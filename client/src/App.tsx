import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/contexts/language-context";
import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { ADMIN_ENABLED } from "@/lib/admin-enabled";
import AdminRouter from "@/components/admin/AdminRouter";
import Home from "@/pages/home";
import NotFound from "@/pages/not-found";

function Router() {
  const [location, navigate] = useLocation();

  // Handle root redirect to default language
  useEffect(() => {
    if (location === "/") {
      const savedLanguage = localStorage.getItem("portfolio-language") || "es";
      navigate(`/${savedLanguage}`);
    }
  }, [location, navigate]);

  return (
    <Switch>
      {/* Admin (dev-only, tree-shaken from prod) */}
      {ADMIN_ENABLED && <Route path="/admin" component={AdminRouter} />}
      {ADMIN_ENABLED && <Route path="/admin/*" component={AdminRouter} />}

      {/* Language-prefixed routes. "projects" is a SECTION of the landing
          (scroll-spy drives /{lang}/projects), so it is handled by :section
          below — there is no separate projects page. */}
      <Route path="/es" component={Home} />
      <Route path="/es/:section" component={Home} />
      <Route path="/en" component={Home} />
      <Route path="/en/:section" component={Home} />

      {/* Fallback for old URLs without language prefix */}
      <Route path="/" component={() => null} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark" storageKey="portfolio-theme">
        <LanguageProvider>
          <TooltipProvider delayDuration={200} skipDelayDuration={400}>
            <MotionConfig reducedMotion="user">
              <div className="scroll-smooth">
                <Toaster />
                <Router />
              </div>
            </MotionConfig>
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
