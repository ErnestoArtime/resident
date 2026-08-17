# PROMPT: EMULADOR TRIPLE ENTERPRISE "RESIDENT OS" — v9 (REV. CRÍTICA POST-COMPARACIÓN) — (CONSOLA WEB + APP MÓVIL HOST + APP MÓVIL HUÉSPED EN UN SOLO ARCHIVO)

Actúa como Desarrollador Frontend Senior y Diseñador de Producto especializado en SaaS B2B Enterprise para el sector PropTech (coliving / student housing / VUT en España). Vas a generar **un único archivo HTML autocontenido** (sin frameworks, sin build step) que sea un emulador triple: una pantalla de selección inicial desde la que se accede a tres prototipos independientes —consola web del operador, app móvil del host y app móvil del huésped— que comparten el mismo objeto de estado en memoria (`state`).

Esta es la **versión v9**: resultado de una revisión crítica de dos implementaciones previas del prompt v8. La revisión detectó fallos concretos que esta versión **exige evitar explícitamente**. Antes de entregar el archivo, lee la **Sección 12 (Checklist de aceptación)** y verifícalo punto por punto.

La App Móvil del Host no es un software contable: es **el sistema operativo para la experiencia del residente** — un Centro de Control de Operaciones e Inbox Inteligente 24/7 que actúa como primera línea de respuesta en la comunicación con el residente. La IA genera respuestas asistidas por contexto (RAG) para reducir el tiempo de respuesta y la carga mental del gestor en más de un 80%, manteniendo siempre al gestor al mando (modo Copiloto) o respondiendo autónomamente solo en consultas de alta certeza (modo Autopiloto, umbral de confianza 85%).

No uses librerías externas (nada de Tailwind, Bootstrap, FontAwesome, React). Todo el CSS y el JavaScript van embebidos en el propio archivo, vanilla. Única dependencia externa permitida: la fuente de Google Fonts (`Inter` + `IBM Plex Mono`) vía `<link>`.

---

## 0. Restricción de iconografía (importante)

No uses una fuente de iconos externa (tipo Material Symbols): en entornos de prototipado esa dependencia falla con frecuencia y rompe el render. Usa **emoji Unicode inline** como sistema de iconos (📊 📅 🏢 👥 💬 🔧 ⚙️ 🔑 💳 🚨 🧠 🛠️ 📌 🔒 etc.). Es autocontenido, no depende de red y funciona igual en cualquier navegador.

---

## 1. Arquitectura del archivo

Cuatro contenedores de nivel superior, controlados por una clase `.hidden { display: none !important; }` y una función `showView(name)`:

- `#presentation-launcher` — pantalla de selección.
- `#web-operator-view` — consola SPA de escritorio.
- `#mobile-host-view` — app móvil del host (emulador de iPhone).
- `#mobile-guest-view` — app móvil del huésped (emulador de iPhone).

Además, una barra superior global `.global-topbar` (fija, `position: sticky`, con botón "← Menú principal") que permanece **oculta** mientras se está en `#presentation-launcher` y se muestra únicamente dentro de los tres prototipos. `showView()` gestiona tanto el toggle de las cuatro vistas como la visibilidad de la topbar, dispara el render inicial del módulo correspondiente (`renderWeb(mod)` / `renderHost()` / `renderPhone()`) y hace `window.scrollTo(0,0)`.

**Regla anti-crash (obligatoria):** toda función de render debe ser idempotente y tolerar cualquier estado de `ui`. Un sub-estado (p. ej. "chat abierto dentro del inbox") se representa como una **sección propia del máquina de estados** con su render resuelto siempre por un map de funciones indexado por esa clave. Si la clave no existe en el map, el render **debe** hacer fallback a la sección raíz (nunca llamar a una función `undefined`). Cambiar la propiedad activa, el modo IA o el toggle de confianza mientras se está dentro de un chat **nunca** debe producir un TypeError ni dejar la pantalla en blanco.

Los tres prototipos comparten un único objeto `state` en memoria (sección 3): cualquier mutación en cualquiera de ellos se refleja en los otros dos re-invocando el render del módulo activo, sin recargar la página.

---

## 2. Sistema de diseño (design tokens)

Fondo oscuro `slate-950`, bordes finos, estética tipo Stripe/Linear. Declara exactamente estas variables en `:root`:

```css
:root {
  --bg:#020617; --surface:#0B1220; --surface-2:#0F172A; --surface-3:#1E293B;
  --border:#1E293B; --border-soft:#172033;
  --ink-900:#F8FAFC; --ink-700:#CBD5E1; --ink-500:#94A3B8; --ink-300:#64748B;
  --accent:#2563EB; --accent-dark:#1D4ED8; --accent-soft:rgba(37,99,235,.14);
  --legal-official:#10B981; --legal-official-soft:rgba(16,185,129,.12);
  --legal-discreet:#8B5CF6; --legal-discreet-soft:rgba(139,92,246,.12);
  --urgent:#F97316; --urgent-soft:rgba(249,115,22,.12);
  --danger:#EF4444; --airbnb:#FF5A5F; --booking:#003580; --directa:#10B981;
}
```

Tipografía: `Inter` para toda la interfaz, `IBM Plex Mono` exclusivamente para identificadores técnicos (`PROP-101`, `RES-2026-A`, `HUE-4401`, `TKT-1`, `DOC-01`), logs de sistema, códigos de acceso y etiquetas `mono`.

Elemento de firma reutilizado en las tres vistas: el **interruptor tipo breaker** (`.breaker`) — un toggle de 44×25px con fondo `#020617`, una palanca interna que se desliza entre "OFF" (gris `#475569→#334155`) y "ON" (azul `#3B82F6→var(--accent-dark)`), usado para todo flag booleano operativo (SES.HOSPEDAJES, webhooks, pasarelas). Debe existir como **función reutilizable** (p. ej. `breaker(on, handler)`) en lugar de HTML duplicado.

---

## 3. Modelo de datos (`state` global)

Un único objeto `state` en JS, referenciado por ID estable desde las tres vistas. Usa `knowledge` como objeto clave-por-propiedad (`{ 'PROP-101': {...} }`) para acceso directo sin `.find()`:

```js
const state = {
  properties: [ // {id:'PROP-10X', name, address, catastral, regimen:'civil'|'lau'|'vut', regimenLabel, occ:'4/5', access:'bluetooth'|'physical', gateway:'stripe'|'manual', ses:boolean} ],
  guests: [ // {code:'HUE-44XX', name, firstName, room, property, origin:'airbnb'|'booking'|'directa', reservation, contrato, fianza, doc:'Verificada'|'Pendiente', deposit:'pending'|'refunding'|'refunded'|'refunded_na', chatOptIn:boolean, chatAlias:string} ],
  reservations: [ // {id:'RES-2026-X', channel, property, checkin, checkout, payment, guestCodes:[...], status:'activas'|'futuras'} ],
  incidents: [ // {id:'INC-3XX', property, title, category, urgency, status, common:boolean, fromTicket:boolean} ],
  aiMode: { 'PROP-101':'copilot', ... }, // por propiedad
  conversations: [ // {id, property, guest, ticketed:boolean, requiresHost:boolean, messages:[{from:'guest'|'host'|'ia', text, at, status, auto?:boolean, confidence?:number}]} ],
  walls: [ // {property, chatName:string, posts:[{id, text, at, by, byType:'host'|'guest'|'legacy', byGuest?:code}]} ],
  knowledge: { 'PROP-10X': {wifi:{ssid,password}, lockbox, trash, ragDocs:[{id, name, size, trained}]} },
  tickets: [ // {id, property, guest, title, source:'chat', status, at} ],
  logs: [ // {type:'OK'|'WARN'|'SYSTEM', msg, ts} — terminal VIVO
};
```

**Semillas mínimas (con narrativa coherente, no aleatoria):**

- 3 `properties` (Código Civil, LAU Temporada, VUT) con **direcciones y catastrales realistas de Madrid** (ej. "C/ Fuencarral 88, Madrid" · "9872304VK4797S0001AB").
- 5 `guests` repartidos entre los 3 canales, cada uno con `firstName`, `room`, estados `doc`/`deposit` variados (al menos uno `🟡 Pendiente Fianza`, uno con documentación pendiente, el resto verificados). Al menos **una reserva con 2 huéspedes** (relación 1→N). **Cada huésped lleva su perfil de chat común** (`chatOptIn:boolean` — al menos uno con `true` y otro con `false` — y `chatAlias`, el nombre de usuario con el que se identifica en el muro, p. ej. `"Luci"`, `"Juanma"`, editable desde su perfil en la App del Huésped).
- 4 `reservations` (3 activas, 1 futura). Pagos realistas por canal: Airbnb "Cobrado por Airbnb", directa "Liquidado vía Stripe", booking "Pendiente Transferencia Bancaria".
- 4 `incidents` (una `common:true`, una resuelta). **Narrativa de ticket:** la conversación del huésped de PROP-101 debe estar ya marcada `ticketed:true` y su incidencia asociada llevar `fromTicket:true` (demuestra "Convertir en Ticket" desde el primer segundo).
- `aiMode` variado: **al menos una propiedad en Autopiloto** (p. ej. la VUT) y el resto en Copiloto.
- `conversations`: 2-3 semilla. **Una de ellas con confianza de respuesta por debajo del umbral** (consulta de agua caliente/caldera), para que en Autopiloto se demuestre el desvío al host.
- `walls` con 1-2 avisos por propiedad activa y `chatName` (nombre visible del chat común de la propiedad, p. ej. `"Chat · Colivia Centro"`, mostrado como cabecera en las tres apps). Además de los avisos oficiales del host (`byType:'host'`), sembrar **mensajes anonimizados de huéspedes anteriores** (`byType:'legacy'`, autor como *"Huésped · Verano 2025"*, *"Ex-inquilino · Hab. 1B"*, *"Anónimo · ago 2025"*) para que el muro muestre vida comunitaria sin exponer identidades pasadas. La participación en el chat **no la decide el operador**: cada huésped activa/desactiva su participación (`chatOptIn`) y elige el usuario con el que se identifica (`chatAlias`) **desde su perfil en la App del Huésped**; solo participan (ven el compositor y aparecen como autor) los huéspedes con `chatOptIn:true`. `knowledge` completo por propiedad (SSID/password/lockbox/trash realistas y coherentes con las consultas semilla); 1 `ticket` abierto coherente con la narrativa anterior.
- `logs`: 4-6 líneas de arranque creíbles (webhook Stripe, OCR, triaje IA, sync de canal).

**Persistencia del modo IA por propiedad:** el estado `aiMode[prop]` **nunca** debe ser sobrescrito por el selector de la demo del host. Al cambiar la propiedad activa en el host, el toggle de modo IA debe **reflejar** el valor sembrado de esa propiedad (inicializar el toggle leyendo `state.aiMode[prop]`, no escribir a ciegas).

Todas las funciones de render leen de `state` en vivo. Cualquier mutación re-invoca el render del módulo activo vía un único helper (`syncAll()`) que re-renderiza las vistas que estén visibles.

---

## 4. Vista A — `#presentation-launcher`

Debe caber en `100vh` sin scroll (usa `@media (max-height: 720px)` para ocultar bloques secundarios si hace falta). Fondo `radial-gradient(circle at top, #1e1b4b 0%, #020617 70%)`.

De arriba a abajo:
1. Badge `Presentación Estratégica 2026`.
2. Título principal corto con una palabra o frase destacada en color de acento. Usar el tagline del producto: **"Resident OS — el sistema operativo para la experiencia del residente"** (destacar "OS" en color de acento). No usar "primera línea de defensa" ni variantes.
3. Subtítulo de una línea.
4. Tarjeta de "declaración del problema comercial" (rentabilidad de canales + autonomía del inquilino + ahorro operativo del host al delegar el 80% de consultas repetitivas en la IA) — ocultable en pantallas bajas.
5. Grid de **3 columnas** (apilable en pantallas estrechas) con las tarjetas de acceso: **Consola Web del Operador** (🏢), **App Móvil del Host** (🛠️), **App Móvil del Huésped** (📱). Cada una con icono, título, 2-3 líneas de descripción y CTA que llama a `showView(...)`.

---

## 5. Vista B — `#web-operator-view` (consola de escritorio)

Layout: sidebar fijo de 236px (logo, `TENANT · COLIVIA MADRID` como texto de demo, grupos de navegación con labels tipo mono, items `data-mod`) + panel principal reactivo. La navegación cambia de módulo vía `renderWeb(mod)` sin recargar.

### 5.1 Dashboard
Grid de 4 KPI cards (ocupación global, ingresos del mes, reservas sin documentación, incidencias abiertas) + **terminal de sistema VIVO** (`.system-terminal`, fondo negro, `IBM Plex Mono`). El terminal se alimenta de `state.logs` a través de una función global `log(type, msg)` que antepone timestamp. **Toda acción relevante de las tres apps debe llamar a `log()`** (webhook, OCR, triaje, sync, aprobación de respuesta IA, respuesta autopiloto enviada, ticket creado, aviso publicado, refund). El terminal **no debe ser una lista hardcodeada**: refleja las acciones reales del usuario en tiempo real.

### 5.2 Reservas
Tabs "Activas"/"Futuras". Tabla con columnas: ID Reserva (mono, clicable), Origen (badge por canal), Propiedad, Fechas, Estado del pago, Avatar Stack de huéspedes. **Clic en el ID de reserva debe navegar a la pestaña correspondiente a su estado** (no limitarse a loguear). Clic en un avatar → módulo Huéspedes con filtro por esa propiedad **y fila resaltada** (`highlight-row`).

### 5.3 Pisos y Propiedades
Bento grid de tarjetas (nombre, ocupación clicable que filtra Huéspedes, badge de régimen legal con color por régimen, badge de modo IA `🛠️ Copiloto`/`🤖 Autopiloto` leído de `state.aiMode`). Clic en la tarjeta → `right-drawer` con overlay que incluye: dirección, referencia catastral, tipo de acceso, pasarela financiera, modo IA por propiedad (escribe `state.aiMode[prop]` **sin pisar el valor de otras propiedades**) y breaker SES.HOSPEDAJES con descripción normativa (RD 933/2021).

### 5.4 Huéspedes
Barra de **3 filtros reactivos** (propiedad, documentación, origen) + botón limpiar cuando hay filtros activos. Tabla con: huésped, código, origen, reserva vinculada (clicable → Reservas), propiedad/habitación, contrato, fianza con botón "Aprobar devolución" cuando `deposit==='pending'` (estado intermedio `refunding` ~900ms → `refunded`, como si llamara a Stripe, con `log()`), documentación. Al llegar vía avatar de Reservas debe aparecer la fila resaltada.

### 5.5 Comunicación y Flujos
Tres columnas:
- **Columna 1**: conversaciones de `state.conversations` + tarjetas "Muro Común" por propiedad. Mismo origen de datos que el Smart Inbox del Host.
- **Columna 2**: hilo seleccionado. Si es un muro → feed + input de publicación. Si es un guest:
  - Histórico de mensajes (burbujas), input funcional que inyecta mensajes en vivo.
  - **Caja de Sugerencia IA (Copilot Box) si el último mensaje es del huésped y no hay respuesta todavía**: texto sugerido + chip de confianza + botón "Aprobar y Enviar" que añade la respuesta del host a la misma conversación (consistente con la app del Host).
  - Si la conversación está marcada `requiresHost` (autopiloto de baja confianza) → caja naranja "🚨 Requiere host".
  - Botonera de disparadores que **cambia de texto según el canal del huésped**: Airbnb/Booking → "Solicitar depósito externo" / "Validar fianza manual"; directa → "Cobrar fianza vía Stripe".
- **Columna 3**: chasis de iPhone **pasivo** (Isla Dinámica) que muestra una notificación push ~2s al pulsar un disparador; su pantalla no cambia de contenido.

### 5.6 Incidencias
Tabs "Activas"/"Histórico". Tarjetas con categoría, urgencia (badge), estado, badge `📌 Publicado en el muro común del piso` si `common:true` y badge `🎫 Desde Smart Inbox` si `fromTicket:true`. Botones `Asignar técnico` (→ "En Proceso") y `Marcar como solucionada` (→ "Resuelta"). Los tickets creados desde la App del Host aparecen aquí con `fromTicket:true`.

### 5.7 Configuración Global
Paneles estáticos: credenciales SES.HOSPEDAJES, webhooks de Channel Manager (Airbnb, Booking.com, Guesty, Avantio — cada uno con su breaker), plantillas de contrato por régimen, pasarelas de pago. Los breakers usan la función `breaker()`.

**Nota sobre el chat común (REQUISITO v9):** la participación en el chat común **no se configura aquí**. Es una decisión **del huésped en su perfil** (App del Huésped → sección perfil/chat): activar o desactivar su participación (`state.guests[code].chatOptIn`) y elegir el **nombre de usuario** con el que se identifica en el muro (`state.guests[code].chatAlias`). El muro muestra únicamente los mensajes de huéspedes con `chatOptIn:true`, firmados con su `chatAlias` (nunca apellidos, teléfonos ni datos de contacto); los de huéspedes anteriores quedan **anonimizados** (`byType:'legacy'`). La consola solo ofrece **supervisión**: listar participación, ver el feed y eliminar mensajes de residentes si hace falta (`log()` + `syncAll()`).

---

## 6. Vista C — `#mobile-host-view` (app del host)

Chasis de **iPhone 15 Pro** centrado (Isla Dinámica, ~390×812px). La barra de controles de demo (`.m-testbar`) debe ir **en un lateral del chasis** (a la derecha del teléfono, alineada verticalmente), **nunca por encima del teléfono**: un iPhone de 812px + una barra superior fuerzan el scroll vertical del demo. Disposición sugerida: contenedor flex `display:flex; justify-content:center; align-items:flex-start; gap:24px;` con la `.m-testbar` como columna estrecha (los grupos de controles apilados y compactos) y el `#mobile-host-view` a su lado, de modo que **el chasis completo sea visible sin scroll en pantallas de portátil/desktop**. Solo en anchos muy reducidos (p. ej. `@media (max-width:900px)`) la testbar puede pasar a una fila inferior compacta que no supere ~64px para no desplazar el teléfono fuera de vista.

**El host gestiona varios pisos desde una única app (REQUISITO v9):** el host no descarga una app por piso. La selección del piso debe estar **integrada dentro del propio teléfono**, no solo en la testbar: una barra de propiedades (`host-propbar`) siempre visible en la cabecera de la pantalla del host, con un chip por propiedad (nombre corto + régimen legal). El chip activo está resaltado; al pulsarlo se conmuta el piso y se refiltran inbox, muro, Brain Base e inquilinos. La testbar conserva su selector como espejo de demo, pero la app funciona autónoma sin la testbar (una sola app multi-piso).

La testbar tiene **tres grupos de controles**:

1. **Propiedad activa**: selector entre `PROP-101 · Código Civil`, `PROP-102 · LAU`, `PROP-103 · VUT`. Cambiar de propiedad **NO sobreescribe** `state.aiMode[prop]`; el toggle de modo IA se sincroniza con el valor sembrado. Refiltra inbox, muro, Brain Base e inquilinos.
2. **Modo IA**: toggle `🛠️ Copiloto` / `🤖 Autopiloto` que escribe `state.aiMode[prop]` y lo refleja en la consola web.
3. **Demo**: toggle `Confianza < 85%` que **debe ser funcional** (ver motor Autopiloto, sección 6.1).

Tono de copy: interno de operador (jerga legal permitida). Única regla dura: **privacidad pseudónima** (sección 8).

Tabbar inferior con **3 módulos** (cada render resuelto por un map de funciones indexado por clave; si la clave no existe → fallback al inbox):

### 6.1 💬 Smart Inbox — el núcleo

Dos pestañas: **Mensajes privados** y **Muro de piso**.

**Motor Autopiloto (REQUISITO CRÍTICO — v9):**
- Una única función, p. ej. `maybeAutopilot(conv)`, se ejecuta cuando llega un mensaje nuevo del huésped a una conversación cuya propiedad está en modo `autopilot`.
- Calcula la sugerencia con la misma `copilotSuggest(prop, text)` compartida con la consola.
- Si `sug.confidence >= 85` **y** el toggle demo `Confianza < 85%` está desactivado → pasados ~900ms añade automáticamente un mensaje `{from:'ia', auto:true, confidence}` con el texto sugerido, log `[OK]` en la consola, y re-renderiza (el huésped lo ve en su chat).
- Si `sug.confidence < 85` **o** el toggle demo está activado → marca `conv.requiresHost = true`, log `[WARN]`, la conversación sube al top del inbox con badge `🚨` y **no responde** hasta que el host aprueba una respuesta.
- El toggle `Confianza < 85%` debe producir ese efecto visible: sin él, las consultas de alta certeza se responden solas; con él, todas escalan al host.

**Pestaña Mensajes privados:**
- Lista de conversaciones de la propiedad activa: huésped con identificador pseudónimo (*"Juan · Hab. 2B"*), canal (badge), último mensaje y badge de estado: `🤖 IA` si hay sugerencia pendiente, `🚨` si `requiresHost`, o el indicador de respuesta ya enviada.
- Al abrir una conversación (chat como **sección propia del máquina de estados**, p. ej. `hostSection:'inboxChat'` con `hostChatGuest`):
  - Histórico en burbujas con autor (Huésped / Tú / IA) y, para respuestas `auto`, el chip `🤖 Autopiloto · 92%`.
  - **Copilot Box**: sugerencia editable con chip de confianza. Acciones: **Aprobar y Enviar** (añade mensaje del host, desmarca `requiresHost`), **Editar** (textarea → "Enviar versión editada"), **Convertir en Ticket** (crea ticket + incidente `fromTicket:true`, marca `conv.ticketed`, deshabilita el botón en posteriores renders).
  - **Regla anti-crash:** volver a la lista ("← Inbox"), cambiar de propiedad o de modo IA mientras el chat está abierto debe re-renderizar sin errores.

**Pestaña Muro de piso:**
- Feed de `state.walls` de la propiedad (cabecera con `chatName`) + compositor del host. Publicar inyecta en `state.walls` (`byType:'host'`) y aparece al instante en "Compañeros de piso" del huésped y en el muro de la consola. Autor mostrado como "Host · Administración".
- **Mensajes de residentes (REQUISITO v9):** el feed incluye los **mensajes libres firmados por los huéspedes que participan** (`byType:'guest'`, autor = su `chatAlias`, ej. `"Luci"`, `"Juanma"` → se ha de poder ver el mapeo alias→huésped desde la ficha custodiada) y los **mensajes anonimizados de huéspedes anteriores** (`byType:'legacy'`, autor tipo *"Huésped · Verano 2025"*), siempre con los datos de contacto ocultos. Los huéspedes con `chatOptIn:false` no publican ni aparecen como autores.
- El host conserva siempre capacidad de supervisión: puede publicar avisos y (opcionalmente) eliminar mensajes de residentes del feed.

### 6.2 🧠 Brain Base (entrenamiento express del inmueble)

- **Formulario de parámetros rápidos**: SSID, contraseña Wi-Fi, código de cajetín, días/hora de basura, pre-rellenados de `state.knowledge[prop]`. Guardar persiste y **mejora la precisión del Copilot Box** (las consultas sobre esos datos pasan a alta certeza) + `log()`.
- **Zona RAG (Drag & Drop)**: área con `ondragover/ondrop` reales + botón de selección de archivo (o "selecciona un archivo" simulado). Al añadir un documento: tarjeta `DOC-XX` con estado `⏳ Entrenando…` → `✅ Entrenado` tras ~1.2s (`trained:true`) y botón de borrado.

### 6.3 👥 Inquilinos & Onboarding

- **Ficha por habitación**: nombre pseudónimo, fechas de estancia, chips `🟢 ID Verificado` / `🟢 Contrato Firmado` / `🟡 Pendiente Fianza` / `🔴 Documentación pendiente` derivados de `state.guests`, badge de canal.
- **QR de Bienvenida**: botón que abre un **overlay** con un QR simulado que incluya los **tres marcadores de esquina** (patrón de cuadrícula renderizado, sin librerías) + texto "Escanea al llegar…" + botón Cerrar. **El overlay debe limpiarse al cambiar de pestaña o de propiedad** (no debe quedar huérfano).
- **Datos custodiados (Solo Host)**: botón 🔒 que despliega un panel con teléfono (enmascarado), documento (parcialmente enmascarado), contrato y la nota RGPD *"Custodiado por el Host · oculto para el resto de inquilinos"*.

---

## 7. Vista D — `#mobile-guest-view` (app del huésped)

Chasis de **iPhone 15 Pro** centrado (Isla Dinámica, ~390×812px). Igual que en la Vista C, la barra de controles de demo (`.m-testbar`) debe ir **en un lateral del chasis** (a la derecha del teléfono), **nunca por encima del teléfono**, para que el chasis completo sea visible sin scroll vertical del demo en desktop (flex `display:flex; justify-content:center; align-items:flex-start; gap:24px;`; la testbar como columna compacta de grupos apilados; solo en `@media (max-width:900px)` pasa a fila inferior compacta ≤~64px). Tiene **cuatro grupos**:

1. **Canal**: `Airbnb` (dispara onboarding obligatorio) vs `Directa` (acceso directo).
2. **Acceso**: `Digital` (Bluetooth) vs `Física` (cajetín).
3. **Checkout**: `Estancia normal` vs `Forzar último día` (flujo de salida).
4. **Chat demo (disparadores funcionales, NO código muerto)**: botones `📶 Enviar consulta Wi-Fi`, `🔥 Enviar avería agua caliente` y `🗑️ Consulta basura (VUT)`. Cada uno debe inyectar un mensaje del huésped **en la conversación del huésped activo** (`CHAT-{GUEST}-{property del huésped}`, no en la de otro inquilino), disparar `maybeAutopilot()` según el modo de esa propiedad y `syncAll()`. **El demo debe funcionar en ambas direcciones:** (a) el mensaje aparece al instante en el Smart Inbox del Host y en la Comunicación de la consola con su Copilot Box; (b) el huésped que lo dispara **ve una respuesta llegar a su chat**: si la propiedad está en Autopiloto la responde el motor con el chip de confianza, y si está en Copiloto se simula la aprobación del host (~1.4s) añadiendo la respuesta sugerida por `copilotSuggest`. Prohibido dejar el mensaje huérfano sin respuesta visible en el chat del huésped.

Tono de copy: humano, empático, cero jerga legal/técnica (ver sección 8).

### 7.1 Onboarding (solo si Canal = Airbnb)
Bloquea el tabbar hasta completarse. 3 pasos con indicador `.m-steps`:
1. **Contacto**: email, teléfono con prefijo, país (con validación mínima de campos vacíos).
2. **Identidad (OCR)**: mensaje empático sobre el registro obligatorio de seguridad. Botón "Escanear documento" que dispara **animación real de línea láser** (`@keyframes`) ~1.1s y avanza automáticamente tras ~1.5s.
3. **Validación**: tarjeta-resumen de la reserva y contacto capturados. "Confirmar y desbloquear la app" → desbloquea el tabbar de forma permanente (para ese canal; al volver a Airbnb se reinicia).

### 7.2 Tabbar inferior (4 módulos, una vez desbloqueado)

**🏠 Mi Estancia**
Mapa oscuro estilizado + "Cómo llegar". Tarjeta de acceso condicional:
- Digital: botón "Mantén pulsado para abrir por Bluetooth" (`onmousedown`/`onmouseup`).
- Física: código del cajetín (`state.knowledge`) + "Marcar como recogida".
Tras la recogida → `✅ Llaves en tu posesión. ¡Disfruta de tu estancia!`. Con "Forzar último día" → **Guía de Salida interactiva de 4 pasos** (hora prevista → foto de la habitación → confirmación de depósito de llaves → despedida que desactiva los accesos). Es un flujo con estado (`checkoutStep`), no una lista estática.

**💬 Mensajes**
Dos pestañas: "Propietario" (chat privado sobre la misma conversación de `state.conversations`; al enviar, autorespuesta genérica del host ~1.2s si aún no hay respuesta, **pero si el host ya aprobó o el autopiloto respondió, se muestra esa respuesta real**) y **"Compañeros de piso"**:
- Feed en vivo de `state.walls` de la propiedad con la cabecera `chatName` (p. ej. "Chat · Colivia Centro"). Incluye avisos oficiales del host, los avisos automáticos de incidencias compartidas, los mensajes de los **huéspedes que participan** (`byType:'guest'`, autor = su `chatAlias`) y los **mensajes anonimizados de huéspedes anteriores** (`byType:'legacy'`, autores tipo *"Huésped · Verano 2025"*).
- **Escritura de mensajes libres (REQUISITO v9):** depende de la **participación de cada huésped** (`state.guests[GUEST].chatOptIn`), no de un flag del muro. Si `chatOptIn:true`, se muestra un compositor funcional; al publicar se añade a `state.walls` como `byType:'guest'` con autor = su **`chatAlias`** (el usuario elegido en su perfil, ej. `"Luci"`), nunca el apellido ni datos de contacto. El mensaje aparece al instante en el feed de los demás residentes y en el muro del Host (supervisión).
- Si `chatOptIn:false`, **no se muestra el compositor**: se informa con un mensaje discreto tipo "Puedes participar en el chat del piso. Actívalo en tu perfil y elige con qué nombre aparecerás." y el feed solo muestra avisos oficiales, mensajes de quienes sí participan y mensajes anonimizados.

**🔧 Incidencias**
Sub-tabs "Nuevo reporte" (textarea pre-rellenado, botón adjuntar foto con miniatura, checkbox "Compartir en el muro del piso", botón "Notificar incidencia" con animación de carga y confirmación empática) e "Historial" (chips `⏳ Buscando técnico` / `✅ Solucionado`). Si compartir está marcado, se inyecta un aviso automático en el muro del piso **y** se crea la incidencia en `state.incidents` (visible en consola).

**📋 Mi Cuenta** (incluye el perfil de chat común — REQUISITO v9)
Habitación en lenguaje llano, tarjeta de WiFi leída de `state.knowledge` (mismo SSID/password que configuró el Host en Brain Base), listado de transacciones. **Además, la tarjeta "Chat del piso":** un breaker "Quiero participar en el chat del piso" que escribe `state.guests[GUEST].chatOptIn`, y un campo "Con qué nombre apareceré" que escribe `state.guests[GUEST].chatAlias` (con validación mínima de no vacío). Los cambios se reflejan al instante: si se desactiva la participación, el compositor de "Compañeros de piso" desaparece; el `chatAlias` firma los mensajes nuevos. Todo con `log()` + `syncAll()`.

---

## 8. Reglas estrictas de copywriting

**En el móvil del huésped** (prohibido en cualquier texto visible del iPhone): "Código Civil", "LAU", "Régimen", "SES.HOSPEDAJES", "Real Decreto 933/2021", "Triaje", "Procesamiento IA", "NLP", "Encolando orden de trabajo". Sustituir por lenguaje humano y tranquilizador ("Registro obligatorio de entrada: por normativa de seguridad…", "Ya estamos localizando al técnico disponible más cercano").

**En la App Móvil del Host** (privacidad pseudónima / "in-house pseudonymity"): en muro comunitario, lista del Smart Inbox y cualquier contexto visible a la comunidad, los residentes se muestran solo como *"Nombre de pila + Habitación"* (ej. "Juan · Hab. 2B"). Nunca apellidos, teléfonos ni redes en contextos compartidos. **En el muro de convivencia:** los mensajes escritos por huéspedes activos llevan autor = su **`chatAlias`** (el usuario que cada huésped eligió en su perfil, ej. "Luci"), y los mensajes de huéspedes anteriores quedan **anonimizados** con etiquetas genéricas (ej. *"Huésped · Verano 2025"*, *"Ex-inquilino · Hab. 1B"*) — nunca su nombre, apellido, habitación actual ni periodo personal identificable si el operador no lo desea. El mapeo `chatAlias` → huésped solo se expone al host en la ficha protegida "Solo Host · Custodiado". Sustituye los grupos de WhatsApp opacos (ilegales bajo RGPD/LOPDGDD) por un canal común seguro.

---

## 9. Integración y sincronización en tiempo real (estado compartido + eventos)

Las tres aplicaciones comparten el mismo objeto `state`. Toda mutación va acompañada de `log()` y termina en `syncAll()` (re-render de las vistas visibles). Asegura estos flujos cruzados:

| Acción | Origen | Se refleja en |
|---|---|---|
| Huésped envía mensaje (chat o preset) | `#mobile-guest-view` | Smart Inbox del Host (con Copilot Box o 🚨) + Comunicación de consola |
| Host aprueba respuesta IA | `#mobile-host-view` o consola | Chat "Propietario" del huésped como respuesta real (no genérica) |
| Autopiloto responde solo | motor `maybeAutopilot` | Chat del huésped (`auto:true`, chip confianza) + log `[OK]` |
| Autopiloto escala (conf < 85%) | motor `maybeAutopilot` | Badge `🚨` + copilot box naranja en consola |
| Host publica aviso en muro | `#mobile-host-view` o consola | Muro "Compañeros de piso" del huésped |
| Huésped escribe un mensaje libre en el muro (si `chatOptIn`) | `#mobile-guest-view` | Feed del muro para el resto de residentes + muro del Host (supervisión) |
| Huésped activa/desactiva su participación o cambia su `chatAlias` | `#mobile-guest-view` (Mi Cuenta) | Compositor de "Compañeros de piso" visible/oculto + firma con su usuario en el muro (y en la consola) |
| Host convierte conversación en ticket | `#mobile-host-view` | Incidencias de consola con `fromTicket:true` |
| Host guarda Wi-Fi / sube PDF | `#mobile-host-view` (Brain Base) | Tarjeta de WiFi del huésped + mayor precisión del Copilot Box |
| Breaker / refund / resolución | Consola web | Estados en fichas de Inquilinos del Host |

---

## 10. Requisitos técnicos de implementación

- Todo el estado (`state` + variables de UI como `webMod`, `commSelected`, `hostProperty`, `hostSection`, `hostChatGuest`, `hostEditing`, `hostAiMode`, `hostLowConf`, `onboardingStep`, `guestChannel`, `guestAccess`, `checkoutForced`, `checkoutStep`, etc.) vive en variables JS globales. Cada acción muta estado → `syncAll()` reconstruye `innerHTML` del módulo activo. Sin frameworks reactivos; solo funciones de plantilla con template literals.
- Eventos como atributos `onclick`/`onchange`/`onkeydown`/`ondrop` inline apuntando a funciones globales (no `type="module"`).
- **Helpers compartidos obligatorios:** `breaker(on, handler)`, `chanBadge(ch)`, `avatarStack(codes)`, `initials(name)`, `log(type, msg)`, `syncAll()`, `copilotSuggest(propId, text)` (usada por host inbox Y consola), y el motor `maybeAutopilot(conv)`.
- **Robustez de render:** ningún render puede depender de un `select`/`input` que otro render no haya creado; al re-renderizar se re-lee el estado desde los elementos o se preserva vía variables `ui`. Los modals/overlays (drawer, QR) se abren con clases `.open`/`.show` y **deben cerrarse/limpiarse** al cambiar de sección o vista.
- El QR se dibuja como cuadrícula CSS/SVG generada con marcadores de esquina (sin librerías).
- Verifica antes de entregar que el bloque `<script>` es JS válido (sin comas colgantes, template literals bien cerrados) — prueba a extraerlo y pasarlo por un checker de sintaxis.

---

## 11. Restricciones heredadas del proyecto

- No propongas infraestructura local en los puertos 8080, 3000 u 8090.
- Multi-tenant: no hardcodees IDs de tenant en la lógica; `TENANT · COLIVIA MADRID` es solo texto de demo.
- El software debe leerse como agnóstico frente a SES.HOSPEDAJES: el flag es opcional por propiedad, nunca obligatorio en el core.
- La App del Host se posiciona como **Asistente Virtual que atiende al 80% de las dudas en tiempo real manteniendo al gestor al mando**, no como "software de gestión inmobiliaria".

---

## 12. Checklist de aceptación (verificar ANTES de entregar)

**Robustez (probarse navegando, no solo leyendo):**
1. Cambiar de propiedad y de modo IA **mientras un chat del inbox está abierto** → sin errores, vuelve/refresca correctamente.
2. Abrir QR de bienvenida y luego cambiar de pestaña o propiedad → el overlay desaparece.
3. El toggle `Confianza < 85%` produce efecto visible (con él, todo escala a `🚨`; sin él, las consultas de alta certeza se responden solas en Autopiloto).
4. `state.aiMode` por propiedad se conserva: sembrar PROP-103 como autopilot y al seleccionarla el toggle la refleja sin resetearla.

**App del Host (multi-piso integrada):**
20. La selección de piso está **dentro del teléfono** (`host-propbar` con chips por propiedad + régimen), y conmutar piso refiltra inbox, muro, Brain Base e inquilinos sin recargar; la app funciona sin la testbar.

**Integración:**
5. Desde la app del huésped, el preset `📶 Consulta Wi-Fi` inyecta el mensaje y aparece al instante en el Smart Inbox del Host con Copilot Box.
6. "Aprobar y Enviar" desde el Host → el huésped ve esa respuesta exacta en su chat (no la genérica).
7. En PROP-103 (autopilot), `🗑️ Consulta basura` se responde sola con chip `🤖 Autopiloto · 92%` y log `[OK]`.
8. "Convertir en Ticket" crea el incidente con badge `🎫 Desde Smart Inbox` y deshabilita el botón en esa conversación.
9. Un aviso publicado en el muro del Host aparece en "Compañeros de piso" del huésped y en la consola.
21. **El chat demo del huésped funciona end-to-end:** cualquiera de los tres disparadores inyecta el mensaje en la conversación **del huésped activo** y el huésped **ve la respuesta llegar** a su chat (Autopiloto → motor con chip de confianza; Copiloto → aprobación simulada del host ~1.4s). Ningún disparador queda sin efecto visible.

**Consola web:**
10. El terminal de sistema refleja eventos reales (log vivo), no una lista estática.
11. Clic en ID de reserva navega a su pestaña; avatar de huésped lleva a Huéspedes con fila resaltada.
12. La Comunicación muestra la misma Copilot Box (o el estado `🚨`) que la app del Host para la misma conversación.

**Layout de demos móviles:**
13. La `.m-testbar` de la app del Host y del Huésped está **en un lateral del chasis** (no por encima); en desktop el iPhone completo (812px) es visible **sin scroll vertical** con la testbar a su derecha, y en `@media (max-width:900px)` colapsa a una fila compacta ≤~64px que no desplaza el teléfono fuera de vista.

**Copy y datos:**
14. Ningún texto del iPhone del huésped contiene jerga legal prohibida (sección 8).
15. En el Host, los residentes aparecen solo como *"Nombre · Hab. X"* fuera de la ficha custodiada.
16. Los datos semilla son realistas y la narrativa conversación→ticket es coherente desde el primer render.
22. El tagline del launcher es **"Resident OS — el sistema operativo para la experiencia del residente"** (sin "primera línea de defensa" en ninguna parte del archivo).

**Muro / chat de convivencia (v9):**
17. El huésped puede escribir **mensajes libres en el muro** cuando tiene **activada su participación** (`chatOptIn:true`; compositor visible, autor = su `chatAlias`) y **no** cuando la ha desactivado (`chatOptIn:false`; solo avisos oficiales, mensajes de quienes participan y mensajes anonimizados + aviso discreto).
18. En el **perfil del huésped** (App del Huésped → Mi Cuenta) se puede **activar/desactivar su participación en el chat común** y **elegir el nombre de usuario** (`chatAlias`) con el que aparece, y el cambio se refleja al instante en las tres apps. **La Configuración Global NO tiene interruptor de chat por propiedad** ni campo de nombre de chat.
19. El muro muestra **mensajes anonimizados de huéspedes anteriores** (autores tipo *"Huésped · Verano 2025"*), sin apellidos ni datos de contacto.

**Cierre:** el bloque `<script>` pasa un checker de sintaxis; el archivo se abre en el navegador sin pasos adicionales.

Entrega el resultado como un único archivo `.html` completo.

