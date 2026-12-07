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

Alegra busca a alguien que mantenga infraestructura AWS en producción, automatice CI/CD y use agentes de IA para reducir trabajo operativo. En Interfaz, José Pablo construyó con el equipo la plataforma original de microservicios en Java/Spring Boot y su infraestructura en Amazon ECS desde 2022. En septiembre de 2025 el equipo inició la migración de 17 servicios a Python en AWS Lambda, bajo su liderazgo, con una reducción reportada del 70 % al 80 % en costos de infraestructura. El equipo revisó documentación técnica para planificar la construcción original y la migración. El perfil también recoge la gestión de infraestructura con CloudFormation y scripts de despliegue para desarrollo, staging y producción, y la atención de incidencias con CloudWatch y tickets. En Pacific Code Labs, José Pablo usa GitHub Actions para publicar productos en GitHub Pages y desplegarlos en AWS. Sóköl demuestra la integración de un agente de Azure AI Foundry con un backend FastAPI en AWS Lambda y un frontend React/TypeScript, desde el contexto de la solicitud hasta la ejecución de acciones, el renderizado y las pruebas de integración.

## Requisitos y evidencia

| Requisito de Alegra | Evidencia | Encaje |
| --- | --- | --- |
| Más de dos años operando infraestructura cloud | Interfaz, julio de 2022 a diciembre de 2025. Construcción de microservicios en Java/Spring Boot e infraestructura en ECS con el equipo desde su ingreso. En septiembre de 2025 inició la migración a Lambda, seguida de soporte tras el despliegue. Pacific Code Labs aporta trabajo en AWS desde febrero de 2026. | Experiencia directa construyendo infraestructura en AWS y liderando su migración. Queda por precisar el alcance de guardias y responsabilidades operativas. |
| AWS en producción, alta concurrencia, disponibilidad y escalado | Migración empresarial en Interfaz y servicios de Tsuru en producción. Ujtö tiene procesamiento asíncrono con SQS, colas de mensajes fallidos y un límite de concurrencia para el worker de Lambda. | Parcial. Faltan volúmenes de tráfico, SLO y ejemplos de alta disponibilidad con mediciones. |
| AWS serverless y ECS | En Interfaz, José Pablo participó en la construcción de la infraestructura ECS y los servicios Java/Spring Boot originales, y lideró su migración a Lambda en Python con API Gateway para HTTP y SQS/EventBridge para procesamiento asíncrono. Ujtö añade S3 y Lambda. Sóköl emite eventos de auditoría e incidentes con SNS. | Sólido para la migración y servicios citados. Confirmar el alcance de administración directa de ECS y casos con EC2, Aurora o VPC. |
| Observabilidad, alertas e incidentes | En soporte AWS, José Pablo investigaba errores con CloudWatch, abría tickets y resolvía incidencias detectadas durante pruebas o reportadas por usuarios. Sóköl aporta configuración de logs y métricas de API Gateway y eventos de auditoría e incidentes. | Evidencia directa de diagnóstico y resolución con tickets. Las alarmas, los dashboards, Grafana y los postmortems siguen por confirmar. |
| Red y seguridad cloud | Workflows con GitHub Actions/OIDC, roles IAM y autenticación Cognito. El SDK de Tsuru firma solicitudes de invitados con SigV4. | Parcial. Confirmar responsabilidad sobre topología VPC, gestión de secretos y cifrado en reposo y en tránsito. |
| Terraform, GitHub Actions y Docker | José Pablo gestionó infraestructura con plantillas de CloudFormation y scripts para desarrollo, staging y producción. Los flujos de CI/CD con GitHub Actions publican frontends en GitHub Pages y despliegan productos en AWS. Por ejemplo, las interfaces de Ujtö se publican en GitHub Pages y Tsuru usa S3 y CloudFront en producción. El pipeline de Sóköl valida pruebas y migraciones de PostgreSQL, construye imágenes Docker, las publica en ECR y despliega en Lambda. Los stacks revisados también usan AWS SAM. En entornos aprovisionados con Terraform, su participación descrita fue el soporte posterior al despliegue. | Experiencia directa en CI/CD e infraestructura como código con CloudFormation y AWS SAM. La autoría de configuraciones o módulos de Terraform queda por confirmar. |
| APIs REST, microservicios, SQL y NoSQL | Interfaz y Pacific Code Labs aportan APIs, arquitectura por eventos, PostgreSQL y Redis. La migración de Interfaz incluyó más de 170 DTOs en Pydantic y más de 211 reglas de validación. Modas Laura añade APIs FastAPI y procesamiento de reportes con Python y pandas sobre Lambda. MySQL figura en el historial técnico. | Sólido para REST, microservicios y SQL. Faltan casos concretos de DynamoDB o MongoDB. |
| Agentes de IA, harnesses o sistemas multiagente | Sóköl usa un agente versionado en Azure AI Foundry, recuperación de información mediante búsqueda en archivos, un contrato JSON validado con Pydantic, ejecución de acciones en FastAPI y renderizado tipado en React. Pasaron 9 de 9 casos de integración contra Lambda de desarrollo. El asistente de programación para Telegram añade un ciclo de agente local, registro de herramientas, MCP, persistencia de sesiones y permisos. | Sólido en construcción de agentes. Falta un caso aplicado a revisión de Terraform, análisis de CloudWatch o automatización multiagente de operaciones cloud. |
| Ahorro, estándares y autonomía de equipos | Interfaz documenta una reducción del 70 % al 80 % en costos de infraestructura y una guía que acortó entre 40 % y 50 % el tiempo de migración. | Sólido para optimización y estandarización. Confirmar alcance de capacitación y plataformas internas de autoservicio. |
| Producto SaaS, backend y facturación | Tsuru es un SaaS en producción con punto de venta, facturación electrónica, tiendas de marca propia y un SDK de TypeScript compartido. Interfaz y Modas Laura aportan integración y mantenimiento de facturación electrónica de Hacienda. | Sólido. La experiencia de producto y facturación es pertinente al negocio de Alegra. |
| Inglés B1/B2 y ubicación | EF SET B2 registrado en 2023. CV ubicado en Costa Rica. | Evidencia directa para el idioma y el país elegible. |
| Certificaciones AWS y re:Invent | Credenciales Solutions Architect - Associate y Cloud Practitioner obtenidas en 2023. | Confirmar renovación o vigencia y participación en re:Invent. |

## Integración técnica de Sóköl

1. **Contexto y orquestación.** La interfaz envía el contexto de la página o del proyecto. FastAPI filtra reglas, acota el historial de conversación e invoca una versión del agente de Azure AI Foundry mediante la Responses API. El agente recupera documentación con búsqueda en archivos.
2. **Contrato y ejecución.** El backend valida el JSON con Pydantic, reintenta si la respuesta es inválida y devuelve una respuesta de respaldo si falla la integración. Las acciones reconocidas se procesan en el backend, con controles de autenticación y alcance por organización para operar sobre proyectos.
3. **Frontend y verificación.** React/TypeScript normaliza los cinco tipos de respuesta y selecciona el componente correspondiente. Las pruebas cubren el contrato del agente y el renderizado. La corrida documentada contra Lambda de desarrollo pasó los nueve casos, incluidos modos de respuesta y citas en español e inglés.

## Puntos para confirmar antes de postular

1. **Producción en AWS.** Queda por precisar el alcance de guardias y operación directa de ECS, además de picos de tráfico, objetivos de disponibilidad y tiempos de recuperación.
2. **Terraform y seguridad.** La experiencia de aprovisionamiento descrita usa CloudFormation. Queda por precisar si hubo cambios propios en código Terraform y el alcance de VPC, secretos y cifrado.
3. **Observabilidad e IA aplicada a operaciones.** El diagnóstico con CloudWatch y la resolución mediante tickets están confirmados. Quedan por confirmar los casos de automatización de este flujo con agentes.
4. **Métricas y credenciales.** Tener a mano la línea base y el período de medición de los ahorros y verificar la vigencia de las credenciales AWS.

## Evidencia revisada

- Confirmación de José Pablo sobre plantillas de CloudFormation, scripts para tres ambientes, atención de incidencias y uso de GitHub Actions para despliegues a GitHub Pages y AWS, y de Azure AI Foundry en Sóköl.
- Confirmación de José Pablo sobre la construcción de la plataforma Java/Spring Boot en ECS desde 2022 y el inicio de la migración en septiembre de 2025.
- El historial de Interfaz, Modas Laura y Pacific Code Labs en `client/src/content/experience.json` y `client/src/content/simple-cv.json` de `dev`, junto con el mapeo de la rama Experian.
- Sóköl: workflow de despliegue del backend, plantilla de API Gateway, módulo de observabilidad, definición del agente y reportes del 3 de octubre de 2026 sobre pruebas de integración y generación de diagramas para proyectos.
- Ujtö: plantilla del worker de Lambda y definición de las colas de transcripción, incluidos los límites de concurrencia y las políticas de redirección de fallos.
- Tsuru: arquitectura y estado de producción en su documentación, e implementación de firma en el [SDK de Tsuru](https://github.com/chepelcr/tsuru-storefront-sdk).
- Modas Laura: historial de facturación electrónica y reportes de cross-docking en el CV, y flujo de GitHub Actions para publicar el sitio en GitHub Pages según el README y el workflow del repositorio.
- Asistente de Telegram: README y auditoría de implementación en el repositorio local `telegram-claude-bot`.

## Archivos de la rama

| Archivo | Cambio |
| --- | --- |
| `hero.json`, `translations/{es,en}.json` | Titular y descripción alineados con ingeniería cloud, CI/CD y agentes de IA. El titular también aparece en el PDF. |
| `about.json`, `experience.json` | Interfaz abre la experiencia con arquitectura, migración y resultados. Se amplían Modas Laura con facturación, reportes y despliegue, y Pacific Code Labs con el alcance de Tsuru, su SDK y la integración del agente de Sóköl. Se usa el título descriptivo Ingeniero de Software para Pacific Code Labs. |
| `skills.json` | AWS e infraestructura, CI/CD, herramientas backend, bases de datos y agentes de IA en orden de relevancia. |
| `projects.json` | Evidencia de arquitectura y ejecución en las fichas de Tsuru, Sóköl y Ujtö del portafolio. Estos casos también quedan resumidos en la experiencia del PDF. |
| `certifications.json`, `education.json`, `training.json` | Formación completa del CV original, con el grado universitario, el Bachillerato Internacional y Educación Media del Liceo de Costa Rica, todos los cursos de las tres instituciones y las cinco certificaciones registradas. El PDF muestra el año de obtención de las credenciales AWS. |
| `seo.json` | Título y descripción de inicio coherentes con el perfil de la rama. |
