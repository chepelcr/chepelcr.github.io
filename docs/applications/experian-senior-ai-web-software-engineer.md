# Experian — Senior AI Web Software Engineer

| | |
|---|---|
| **Empresa** | Experian (Experian Partner Solutions) |
| **Puesto** | Senior AI Web Software Engineer |
| **Ubicación** | Heredia, Costa Rica — 100 % remoto |
| **Reporta a** | Director of Web Development |
| **Oferta** | https://www.linkedin.com/jobs/view/4492730177/ |
| **Rama** | `experian/senior-ai-web-software-engineer` (desde `dev`) |

## Qué buscan, en una frase

Un ingeniero web senior (React + TypeScript + Node) que construya **productos white-label**
—componentes embebidos en aplicaciones de socios y sitios alojados con la marca del socio—
usando **agentes de IA como método principal de implementación**, y que responda por ese
código en producción.

## Requisito → evidencia

Fuerza: ●●● directa · ●● clara pero parcial · ● adyacente

| Requisito de la oferta | Evidencia | Fuerza |
|---|---|---|
| Dirigir agentes de IA como método principal de implementación | Tsuru, Sóköl, Ujtö y La Ruta del Churchill se construyen con Claude Code. Cada repositorio tiene reglas para agentes (`CLAUDE.md` / `AGENTS.md`) y el roadmap se gestiona por MCP (`pcl-admin`), con estado y evidencia en cada tarea. | ●●● |
| Descomponer funcionalidades en tareas para agentes y escribir prompts y specs | Tareas `TSR-RXX-XX` / `LRC` / `FCR` con contexto, `nextAction` y evidencia. Reglas como "¿esto ya es data?" en Churchill o los checks de i18n y texto sin hardcodear, escritas para que el agente no se desvíe. | ●●● |
| Revisar código generado por IA (bugs, seguridad, arquitectura) | Puertas de verificación antes de cerrar una tarea ("cada afirmación se verificó contra el árbol"), `check:bundle`, y el rollout de RBAC de `log` a `enforce` en Sóköl. | ●● |
| Usar IA para pruebas y buscar lo que el generador no cubrió | Sóköl: Vitest + Testing Library. Churchill: 44 suites unitarias en Python y 27 smoke tests en Node, que cubren casos de configuración y de borde (gradería, portones, terreno). | ●● |
| End-to-end + soporte en producción ("ownership does not stop at the merge") | Todos los productos están en producción y los opera él mismo. En Interfaz dio soporte post-release a 17 microservicios migrados. | ●●● |
| Diseño de interfaces y APIs, límites de estado y servicios, versionado y compatibilidad hacia atrás | SDK `@chepelcr/tsuru-storefront-sdk` en v2.2 (releases 1.1 → 1.2 → 2.x) y design systems versionados por tag (Sóköl DS v0.5.8). Convergencia del wire a snake_case con DTOs tipados entre repositorios (TSR-265..269). | ●●● |
| Diseñar para entornos que no controlas (host hostil, configuración desconocida del socio, cliente inesperado de la API) | Storefronts white-label que se configuran con `/config.json` (modo demo/prod, `orgId`). API pública SigV4 para invitados anónimos, límites por visitante y errores tipados 402/429. Respaldo de contenido cuando la API cae (Ujtö, Sóköl). | ●● |
| 5+ años construyendo y operando software web | 2021–hoy: Modas Laura. 2022–2025: Interfaz. 2026–hoy: Pacific Code Labs. | ●●● |
| Título universitario | Bachillerato en Informática Empresarial (ver `education.json`). | ●●● |
| React + TypeScript en navegador y servidor; React y Node | Frontends en React + TS + Vite. API de Tsuru en Express/TypeScript sobre Lambda con Drizzle. | ●●● |
| Librerías de componentes, design systems o SDKs consumidos por otros | Tsuru storefront SDK (familia de templates white-label), Tsuru DS (GitHub Packages), Sóköl DS (3 apps) y Ujtö DS. | ●●● |
| Server-side / full-stack: servicios Node, APIs, integraciones | Express en Lambda, FastAPI, integración con Hacienda (XML), SES y Cognito. | ●●● |
| Seguridad web práctica (inyección/XSS, auth y sesión, riesgo de dependencias, datos sensibles) | Cognito (user pool + identity pool), Bearer vs SigV4, RBAC jerárquico, rich text renderizado a nodos React (sin HTML) y bundle público sin configuración sensible. | ●● |
| DevOps y CI/CD, tooling de pruebas y build | GitHub Actions (OIDC → SSM, Pages, publicación de paquetes), CodePipeline, SAM y CloudFormation, pnpm. | ●●● |

## Brechas y cómo cubrirlas

1. **"Senior" en React/TS con un empleador.** La experiencia profunda en React y TypeScript
   es de 2026 y en proyectos propios. En Interfaz el trabajo era backend (Java y Python).
   *Cómo cubrirlo:* presentar Pacific Code Labs como experiencia profesional y llevar a la
   entrevista el SDK y los design systems (son públicos).
2. **Componentes embebidos en apps de terceros** (widgets en iframe o web components,
   aislamiento de CSS, `postMessage`, CSP del host). No hay un caso explícito.
   *Cómo cubrirlo:* hablar de la experiencia white-label de Tsuru y, si hay tiempo antes de
   la entrevista, un spike pequeño: un widget de Tsuru como web component con Shadow DOM.
3. **Riesgo de dependencias** (auditoría y SCA). No hay evidencia en el CV.
   *Cómo cubrirlo:* mencionar lockfiles congelados en CI y, si es real, agregar
   `pnpm audit` o Dependabot a algún repositorio.
4. **Inglés B2.** Es un equipo global. Conviene preparar en inglés las historias del
   SDK y de la migración de 17 servicios.

## Archivos cambiados en esta rama

| Archivo | Cambio |
|---|---|
| `hero.json`, `translations/{es,en}.json` (`hero.*`) | Título "Senior Web Software Engineer · AI-Assisted Development", subtítulo React · TypeScript · Node · AWS. |
| `about.json` | Resumen orientado al desarrollo dirigido por IA, el SDK, los design systems y el ownership en producción. |
| `experience.json` | Nueva entrada **Pacific Code Labs** (2026–hoy) primero. Interfaz reenfocada en integraciones y soporte en producción. |
| `projects.json` | Nuevos: Tsuru, Sóköl, Ujtö y La Ruta del Churchill. Video Transcription y Linux Commands salen del CV (siguen en la web). |
| `skills.json` (`pdf.groups`) | Reordenado: TypeScript/React/Node primero; IA y agentes; testing y CI. |
| `seo.json` | Título del sitio alineado al rol. |

## Por confirmar con José Pablo

- [ ] Nombre del cargo y fecha de inicio en **Pacific Code Labs** (puse "Enero 2026").
- [ ] URL pública de Tsuru que quieras mostrar (puse `app.tsuru.jcampos.dev`) y si los
      repositorios enlazados deben ser públicos.
- [ ] Si quieres conservar BeautyMarket en el CV o reemplazarlo del todo por Tsuru (hoy
      quedan los dos).
