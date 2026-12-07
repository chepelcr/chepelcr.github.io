# Alegra — Cloud Engineer Jr/Mid (IA First)

| Campo | Detalle |
| --- | --- |
| Empresa | Alegra |
| Puesto | Cloud Engineer Jr/Mid (IA First) |
| Modalidad | Remota, jornada completa. Costa Rica figura entre los países elegibles. |
| Oferta | [Portal de Alegra, vacante 753920](https://jobs.alegra.com/jobs/753920-cloud-engineer-jr-mid-ia-first) · [Publicación de Alegra en LinkedIn](https://co.linkedin.com/jobs/view/cloud-engineer-jr-mid-ia-first-at-alegra-4498889683) |
| Rama | `alegra/cloud-engineer-jr-mid-ia-first`, desde `dev` |
| Revisión | 7 de diciembre de 2026 |

## Enfoque del CV

Alegra busca a alguien que mantenga infraestructura AWS en producción, automatice CI/CD y use agentes de IA para reducir trabajo operativo. La experiencia más cercana es la migración de 17 microservicios de ECS a Lambda en Interfaz, con una reducción reportada del 70 % al 80 % en costos de infraestructura. El perfil también recoge la gestión de infraestructura con CloudFormation y scripts de despliegue para desarrollo, staging y producción, y la atención de incidencias con CloudWatch y tickets. En Pacific Code Labs, José Pablo usa GitHub Actions para publicar productos en GitHub Pages y desplegarlos en AWS. Sóköl es un asistente bilingüe de Pacific Code Labs que ayuda a ingenieros de protección contra incendios y diseño eléctrico a evaluar requisitos NFPA, crear proyectos y generar diagramas unifilares preliminares. Integra Azure AI Foundry con un backend en AWS Lambda que ejecuta los cálculos eléctricos.

## Requisitos y evidencia

| Requisito de Alegra | Evidencia | Encaje |
| --- | --- | --- |
| Más de dos años operando infraestructura cloud | Interfaz, julio de 2022 a diciembre de 2025. El cargo registrado es Ingeniero de Software y la experiencia incluye diseño en AWS, coordinación de la migración y soporte posterior al despliegue. Pacific Code Labs aporta trabajo en AWS desde febrero de 2026. | Sólido en AWS. Conviene precisar cuánto del tiempo en Interfaz se dedicó a operación de infraestructura y qué responsabilidades operativas eran propias. |
| AWS en producción, alta concurrencia, disponibilidad y escalado | Migración empresarial en Interfaz y servicios de Tsuru en producción. Ujtö tiene procesamiento asíncrono con SQS, colas de mensajes fallidos y un límite de concurrencia para el worker de Lambda. | Parcial. Faltan volúmenes de tráfico, SLO y ejemplos de alta disponibilidad con mediciones. |
| AWS serverless y ECS | Interfaz migró servicios Java Spring Boot en ECS a Lambda en Python, con API Gateway para HTTP y SQS/EventBridge para procesamiento asíncrono. Ujtö añade S3 y Lambda. Sóköl emite eventos de auditoría e incidentes con SNS. | Sólido para la migración y servicios citados. Confirmar el alcance de administración directa de ECS y casos con EC2, Aurora o VPC. |
| Observabilidad, alertas e incidentes | En soporte AWS, José Pablo investigaba errores con CloudWatch, abría tickets y resolvía incidencias detectadas durante pruebas o reportadas por usuarios. Sóköl aporta configuración de logs y métricas de API Gateway y eventos de auditoría e incidentes. | Evidencia directa de diagnóstico y resolución con tickets. Las alarmas, los dashboards, Grafana y los postmortems siguen por confirmar. |
| Red y seguridad cloud | Workflows con GitHub Actions/OIDC, roles IAM y autenticación Cognito. El SDK de Tsuru firma solicitudes de invitados con SigV4. | Parcial. Confirmar responsabilidad sobre topología VPC, gestión de secretos y cifrado en reposo y en tránsito. |
| Terraform, GitHub Actions y Docker | José Pablo gestionó infraestructura con plantillas de CloudFormation y scripts para desarrollo, staging y producción. Los flujos de CI/CD con GitHub Actions publican frontends en GitHub Pages y despliegan productos en AWS. Por ejemplo, las interfaces de Ujtö se publican en GitHub Pages y Tsuru usa S3 y CloudFront en producción. El pipeline de Sóköl valida pruebas y migraciones de PostgreSQL, construye imágenes Docker, las publica en ECR y despliega en Lambda. Los stacks revisados también usan AWS SAM. En entornos aprovisionados con Terraform, su participación descrita fue el soporte posterior al despliegue. | Experiencia directa en CI/CD e infraestructura como código con CloudFormation y AWS SAM. La autoría de configuraciones o módulos de Terraform queda por confirmar. |
| APIs REST, microservicios, SQL y NoSQL | Interfaz y Pacific Code Labs aportan APIs, arquitectura por eventos, PostgreSQL y Redis. MySQL figura en el historial técnico. | Sólido para REST, microservicios y SQL. Faltan casos concretos de DynamoDB o MongoDB. |
| Agentes de IA, harnesses o sistemas multiagente | Sóköl integra Azure AI Foundry, recuperación de información, validación Pydantic y pruebas de integración sobre Lambda. El asistente activa flujos de evaluación normativa, creación de proyectos y cálculo de cargas que producen diagramas unifilares preliminares. El asistente de programación para Telegram añade un ciclo de agente local, registro de herramientas, MCP, persistencia de sesiones y permisos. | Sólido en construcción de agentes. Falta un caso aplicado a revisión de Terraform, análisis de CloudWatch o automatización multiagente de operaciones cloud. |
| Ahorro, estándares y autonomía de equipos | Interfaz documenta una reducción del 70 % al 80 % en costos de infraestructura y una guía que acortó entre 40 % y 50 % el tiempo de migración. | Sólido para optimización y estandarización. Confirmar alcance de capacitación y plataformas internas de autoservicio. |
| Producto SaaS, backend y facturación | Tsuru es un producto SaaS de punto de venta y facturación electrónica. En Interfaz se integró la facturación XML del Ministerio de Hacienda para múltiples empresas. | Sólido. La experiencia de producto y facturación es pertinente al negocio de Alegra. |
| Inglés B1/B2 y ubicación | EF SET B2 registrado en 2023. CV ubicado en Costa Rica. | Evidencia directa para el idioma y el país elegible. |
| Certificaciones AWS y re:Invent | Credenciales Solutions Architect - Associate y Cloud Practitioner obtenidas en 2023. | Confirmar renovación o vigencia y participación en re:Invent. |

## Puntos para confirmar antes de postular

1. **Producción en AWS.** Queda por precisar el alcance de guardias y operación directa de ECS, además de picos de tráfico, objetivos de disponibilidad y tiempos de recuperación.
2. **Terraform y seguridad.** La experiencia de aprovisionamiento descrita usa CloudFormation. Queda por precisar si hubo cambios propios en código Terraform y el alcance de VPC, secretos y cifrado.
3. **Observabilidad e IA aplicada a operaciones.** El diagnóstico con CloudWatch y la resolución mediante tickets están confirmados. Quedan por confirmar los casos de automatización de este flujo con agentes.
4. **Métricas y credenciales.** Tener a mano la línea base y el período de medición de los ahorros y verificar la vigencia de las credenciales AWS.

## Evidencia revisada

- Confirmación de José Pablo sobre plantillas de CloudFormation, scripts para tres ambientes, atención de incidencias y uso de GitHub Actions para despliegues a GitHub Pages y AWS, y de Azure AI Foundry en Sóköl.
- El historial de Interfaz y Pacific Code Labs en `client/src/content/experience.json` y `client/src/content/simple-cv.json` de `dev`, junto con el mapeo de la rama Experian.
- Sóköl: workflow de despliegue del backend, plantilla de API Gateway, módulo de observabilidad, definición del agente y reportes del 3 de octubre de 2026 sobre pruebas de integración y generación de diagramas para proyectos.
- Ujtö: plantilla del worker de Lambda y definición de las colas de transcripción, incluidos los límites de concurrencia y las políticas de redirección de fallos.
- Tsuru: arquitectura y estado de producción en su documentación, e implementación de firma en el [SDK de Tsuru](https://github.com/chepelcr/tsuru-storefront-sdk).
- Asistente de Telegram: README y auditoría de implementación en el repositorio local `telegram-claude-bot`.

## Archivos de la rama

| Archivo | Cambio |
| --- | --- |
| `hero.json`, `translations/{es,en}.json` | Titular y descripción alineados con ingeniería cloud, CI/CD y agentes de IA. El titular también aparece en el PDF. |
| `about.json`, `experience.json` | Resumen y experiencia bilingües centrados en migración a serverless, CloudFormation y despliegues por ambiente, CI/CD con GitHub Actions, atención de incidencias y construcción de agentes con Azure AI Foundry. Se usa el título descriptivo Ingeniero de Software para Pacific Code Labs. |
| `skills.json` | AWS e infraestructura, CI/CD, herramientas backend, bases de datos y agentes de IA en orden de relevancia. |
| `projects.json` | Evidencia de arquitectura y ejecución en las fichas de Tsuru, Sóköl y Ujtö del portafolio. Estos casos también quedan resumidos en la experiencia del PDF. |
| `certifications.json`, `education.json`, `training.json` | Año de obtención de las dos credenciales AWS visible en el PDF. Formación priorizada en el grado universitario, Linux y seguridad y arquitectura AWS. |
| `seo.json` | Título y descripción de inicio coherentes con el perfil de la rama. |
