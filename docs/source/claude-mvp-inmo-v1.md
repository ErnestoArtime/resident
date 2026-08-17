Vale, partiendo de cero y mirando solo lo que piden los tres MVP, hay un detalle arquitectónico que condiciona todo: tu prototipo funciona sobre **un único `state` global compartido** entre consola, host y huésped, con sincronización en tiempo real (`syncAll`). Eso te dice qué tecnología encaja: no necesitas tres apps, necesitas **un backend que sea la fuente de verdad en tiempo real y tres interfaces sobre él**.

**Cómo lo montaría yo**

Un solo monorepo, una sola base de código web:

- **Frontend:** React + Vite + TypeScript, una única app con tres "shells" (operador / host / huésped) decididos por rol al hacer login. Es la traducción directa de tu HTML autocontenido: mismo estado, tres vistas. La consola del operador es la misma app en viewport desktop.
- **Backend + estado compartido:** aquí tienes dos caminos:
  - **Supabase** (Postgres + Realtime + Auth + Storage + pgvector). Es la opción "aburrida y segura": roles con Row Level Security (crítico para tu privacidad pseudónima: el huésped solo ve alias en contextos comunes), suscripciones realtime para chat/muro/incidencias, y pgvector para el RAG del Brain Base sin añadir otro servicio.
  - **Convex**, que merece mención porque su modelo es literalmente "estado global reactivo compartido": las queries se actualizan solas en todos los clientes cuando cambia el dato. Mapea casi 1:1 a tu `syncAll()`. Menos maduro que Supabase, pero para este patrón concreto es más natural y hay menos código de sincronización que escribir.
- **IA (copilot/autopilot):** un endpoint serverless (Vercel Functions o Supabase Edge Functions) que recibe el mensaje del huésped, consulta el RAG de la propiedad, devuelve respuesta + `confidence`, y tu lógica de `>=85 responde solo / <85 escala al host` vive ahí. Claude Haiku o GPT-4o-mini para mantener costes bajos; el umbral de confianza lo calculas pidiendo al modelo que se autoevalúe o con un segundo paso barato de clasificación.
- **OCR del onboarding:** para MVP, la API de visión del propio LLM (le mandas la foto del documento y extrae campos). Evitas integrar un servicio OCR dedicado.

**¿Es viable como PWA? Sí, y de hecho es el formato correcto para este MVP**

Todo lo que piden los tres MVP es "web-friendly": chat, listas, formularios, cámara para OCR, QR (lo lees con la cámara vía librería JS). No hay nada que exija nativo. Los dos únicos puntos débiles reales:

1. **Push en iOS:** funciona desde iOS 16.4, pero solo si el usuario instala la PWA en pantalla de inicio. Para el host (usuario motivado, la usa a diario) no es problema. Para el huésped, diseña el onboarding para que la instalación sea el paso 0, y ten fallback por email/SMS para lo crítico.
2. **Percepción de "app de verdad":** si más adelante quieres estar en stores, envuelves con Capacitor sin reescribir nada.

**Costes (MVP, tráfico bajo)**

| Bloque | Herramienta | €/mes |
|---|---|---|
| Hosting frontend + funciones | Vercel | 0–20 |
| Backend/realtime/auth/vector | Supabase (o Convex) | 0–25 |
| IA (copilot + RAG + OCR visión) | Anthropic u OpenAI | 30–150 según volumen |
| Push web | Web Push/FCM | 0 |
| Errores | Sentry free tier | 0 |
| Dominio | — | ~12/año |

Es decir, **30–200 €/mes** realistas para MVP, y la partida variable es casi toda IA. Con un solo desarrollador y este stack, los tres MVP en versión funcional son cosa de 4–8 semanas porque compartes el 70% del código entre las tres vistas.

Mi única decisión abierta de verdad sería Supabase vs Convex. ¿Quieres que comparemos esos dos en concreto para tu caso (chat + muro + estado por propiedad), o hay alguna restricción que no conozco, tipo equipo, presupuesto tope o fecha?
