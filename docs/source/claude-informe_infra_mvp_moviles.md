# Resident OS — Informe de infraestructuras para el MVP
### Desarrollo, despliegue, costes y recomendación
*Agosto 2026*

---

## 1. Contexto y alcance

Este informe evalúa las opciones de infraestructura para construir y desplegar los tres MVP de Resident OS (consola web del operador, app del host y app del huésped) partiendo de cero, sin infraestructura contratada actualmente.

Los requisitos técnicos que condicionan la elección, derivados del prototipo funcional v9, son los siguientes: un estado global compartido entre las tres interfaces con sincronización en tiempo real; chat privado y muro de piso; privacidad pseudónima con control de acceso por rol (el huésped nunca ve datos reales de otros huéspedes en contextos comunes); un sistema de conocimiento (Brain Base) con RAG por propiedad; lógica de autopilot/copilot con umbral de confianza (≥85 responde solo, <85 escala al host); onboarding con OCR de documentos; y notificaciones push.

La arquitectura de aplicación ya está decidida y es común a todas las opciones de este informe: **PWA única en React + Vite + TypeScript** con tres shells por rol, sobre **Supabase** (Postgres + RLS + Realtime + Storage + pgvector). Lo que varía entre opciones es **dónde y cómo se aloja**.

---

## 2. Entorno de desarrollo (coste: 0 €)

El desarrollo completo puede hacerse sin gastar nada, independientemente de la opción de despliegue elegida.

El stack local se compone de Supabase CLI, que levanta la plataforma completa (Postgres, Auth, Realtime, Storage, Studio) en Docker sobre la máquina de desarrollo, replicando exactamente el entorno de producción; Vite como servidor de desarrollo del frontend con recarga instantánea; y Git con GitHub (plan gratuito) como repositorio y base del despliegue continuo posterior.

La única partida de desarrollo con coste potencial es la API de IA para probar el copilot/autopilot y el OCR. Durante el desarrollo, con volúmenes de prueba, se mueve entre 5 y 20 €/mes usando modelos económicos (Claude Haiku o GPT-4o-mini). Es además diferible: la lógica de confianza puede desarrollarse primero con respuestas simuladas (como ya hace el prototipo) y conectar la API real al final.

**Coste total de la fase de desarrollo: 0–20 €/mes.**

---

## 3. Opciones de despliegue

### Opción A — Cloud gestionado en capa gratuita (Supabase Free + Vercel Hobby)

Frontend en Vercel (plan Hobby, gratuito, con HTTPS, CDN y deploy automático desde GitHub), backend en Supabase Cloud plan Free (500 MB de base de datos, 1 GB de storage, 50.000 usuarios de auth mensuales, Realtime incluido, pgvector incluido), y las funciones del autopilot en Supabase Edge Functions o Vercel Functions (ambas con capa gratuita suficiente para MVP).

Limitaciones relevantes del plan gratuito de Supabase: el proyecto se pausa tras una semana sin actividad (se reactiva con un clic, pero no es aceptable con usuarios reales) y no hay backups automáticos. Es la opción correcta para desarrollo, demos y validación con usuarios de prueba, no para operar con residentes reales.

| Partida | Coste |
|---|---|
| Vercel Hobby | 0 € |
| Supabase Free | 0 € |
| IA (API) | 5–50 €/mes según uso |
| Push web (Web Push/FCM) | 0 € |
| Sentry (free tier) | 0 € |
| Dominio | ~12 €/año |
| **Total** | **~5–50 €/mes + 12 €/año** |

### Opción B — Cloud gestionado en planes de pago (Supabase Pro + Vercel)

La misma arquitectura de la opción A subiendo Supabase al plan Pro (~25 US$/mes): 8 GB de base de datos, 100 GB de storage, backups diarios con 7 días de retención, sin pausa por inactividad y soporte por email. Vercel puede seguir en Hobby mientras el proyecto sea de un solo desarrollador sin necesidades de equipo.

Es la opción natural para el momento en que entran los primeros usuarios reales: los backups gestionados y la ausencia de pausas son el mínimo exigible cuando se manejan fianzas y documentos de identidad.

| Partida | Coste |
|---|---|
| Vercel Hobby | 0 € (o Pro 20 US$/mes si hace falta equipo) |
| Supabase Pro | ~23 €/mes |
| IA (API) | 30–150 €/mes según uso |
| Push web | 0 € |
| Sentry | 0–26 €/mes |
| Dominio | ~12 €/año |
| **Total** | **~55–200 €/mes** |

### Opción C — VPS auto-gestionado (Hetzner + Coolify + Supabase self-hosted)

Un único servidor virtual ejecuta toda la plataforma: Supabase self-hosted en Docker (es open source), el frontend servido como estáticos con HTTPS automático, y un contenedor propio para las funciones de IA. Coolify o Dokploy (ambos open source) aportan la experiencia de despliegue desde Git.

Precios actuales de Hetzner (tras la subida de tarifas de abril de 2026): la entrada es el CX23 a 5,49 €/mes, pero Supabase self-hosted completo requiere holgura de RAM, por lo que el dimensionado realista es un plan de 4 vCPU / 8 GB (~14–17 €/mes) más backups automáticos del servidor (~3 €/mes). Todos los planes incluyen 20 TB de tráfico.

La contrapartida no es económica sino operativa: sin SLA, sin point-in-time recovery gestionado, actualizaciones de seguridad y de los contenedores a cargo del propietario, y responsabilidad total sobre la verificación de backups. En fase MVP, ese tiempo de administración compite directamente con el tiempo de producto.

| Partida | Coste |
|---|---|
| VPS 4 vCPU / 8 GB (Hetzner CPX31 o equivalente) | 14–17 €/mes |
| Backups del VPS | ~3 €/mes |
| Supabase self-hosted + Coolify | 0 € |
| IA (API) | 30–150 €/mes |
| Push web, GlitchTip (errores) | 0 € |
| Dominio | ~12 €/año |
| **Total** | **~48–170 €/mes** |

### Opción D — Apps nativas (Expo/React Native) — descartada para MVP

Se incluye por completitud. Duplica el esfuerzo de frontend (dos apps móviles más la consola web), añade 99 US$/año de Apple Developer y 25 US$ únicos de Google Play, e impone ciclos de revisión de las stores en cada iteración. Nada en los tres MVP exige capacidades nativas: cámara (OCR, QR), push y offline básico están cubiertos por la PWA. Si en el futuro se necesita presencia en stores, la PWA se envuelve con Capacitor sin reescritura.

---

## 4. Comparativa resumen

| Criterio | A: Cloud Free | B: Cloud Pro | C: VPS | D: Nativo |
|---|---|---|---|---|
| Coste fijo mensual | 0 € | ~23 € | ~18–20 € | ~10 € + stores |
| Coste total típico MVP | 5–50 € | 55–200 € | 48–170 € | 80–380 € |
| Apto para usuarios reales | No (sin backups) | Sí | Sí, con esfuerzo | Sí |
| Carga operativa | Ninguna | Ninguna | Alta | Media |
| Velocidad para llegar a MVP | Máxima | Máxima | Media | Baja |
| Residencia de datos UE controlada | Parcial | Parcial (región elegible) | Total | Parcial |
| Reversibilidad | Total (Postgres estándar) | Total | Total | Total |

En todas las opciones la partida dominante y realmente variable es la **IA**, que es idéntica en cualquier escenario y depende del volumen de conversaciones, no de la infraestructura. La diferencia de infraestructura pura entre la opción de pago más barata y la más cara es de apenas 20–25 €/mes.

---

## 5. Recomendación

**La ruta menos cara y factible es una secuencia, no una opción única:**

**Fase 1 — Desarrollo y validación (ahora → primeras demos): Opción A, coste ~0 €.** Desarrollo local con Supabase CLI y despliegue en las capas gratuitas de Vercel y Supabase. Permite construir los tres MVP completos, hacer demos a operadores y validar con usuarios de prueba sin comprometer un euro de infraestructura. La única factura es la API de IA, y solo cuando se conecte de verdad.

**Fase 2 — Primeros usuarios reales: Opción B, coste ~55–200 €/mes.** El salto a Supabase Pro es un cambio de plan, no una migración: mismo proyecto, misma base de datos, se activan backups y desaparecen las pausas. Es el momento en que fianzas y documentos reales exigen respaldo gestionado.

**Fase 3 — Escala o requisito contractual: Opción C como salida garantizada.** Al ser Supabase open source y Postgres estándar, la migración a VPS propio es un `pg_dump` y una restauración. Los disparadores que la justificarían son que la factura cloud supere de forma sostenida los ~100 €/mes de infraestructura, o que un operador exija contractualmente residencia y control total de datos en la UE.

Esta secuencia minimiza el coste en cada fase (empieza en cero), no exige ninguna decisión irreversible (todo el stack es estándar y portable) y concentra el tiempo disponible en el producto, que es el recurso realmente escaso en fase MVP.

---

## 6. Presupuesto orientativo del primer año

Asumiendo 3 meses de desarrollo (fase 1) y 9 meses de operación temprana (fase 2) con uso moderado de IA:

| Concepto | Cálculo | Total anual |
|---|---|---|
| Infraestructura fase 1 | 3 meses × 0 € | 0 € |
| IA en desarrollo | 3 meses × ~10 € | ~30 € |
| Infraestructura fase 2 | 9 meses × ~23 € | ~207 € |
| IA en operación | 9 meses × 40–100 € | 360–900 € |
| Dominio | anual | ~12 € |
| **Total primer año** | | **~610–1.150 €** |

El presupuesto del primer año queda por debajo de lo que costaría un solo mes de desarrollo subcontratado, y más del 70% del gasto es IA, es decir, gasto proporcional al uso real del producto.

