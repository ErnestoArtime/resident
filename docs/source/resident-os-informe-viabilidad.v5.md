# Resident OS — Informe de Viabilidad Estratégica, de Producto y de Tecnología

**Documento de trabajo interno · Confidencial**
Preparado como panel multidisciplinar (CEO SaaS B2B · PM Senior · Arquitecto Enterprise · CTO PropTech · Consultor Student Housing/Coliving · Especialista en operaciones de alojamiento en España · Especialista en IA aplicada · CFO SaaS · Asesoría legal en protección de datos y contratación digital)
Fecha: 30 de julio de 2026 · Versión 1.0

> **Nota metodológica.** Las cifras de mercado y el estado regulatorio citados en este documento se han verificado contra fuentes públicas a fecha de redacción (julio 2026). Tres de los pilares legales sobre los que se apoya el producto — LAU Temporada, VUT y el registro SES.HOSPEDAJES — están en movimiento regulatorio activo *ahora mismo*. Este informe señala explícitamente qué afirmaciones son hechos verificados, cuáles son estimaciones y cuáles requieren validación jurídica antes de comprometer roadmap o inversión. No sustituye asesoramiento legal, fiscal o de protección de datos específico.

---

## Índice

1. [Resumen ejecutivo](#cap1)
2. [Análisis del mercado](#cap2)
3. [Problemas del sector](#cap3)
4. [Análisis de competencia](#cap4)
5. [Propuesta de valor](#cap5)
6. [Estrategia de producto](#cap6)
7. [Definición del producto](#cap7)
8. [Inteligencia artificial](#cap8)
9. [Arquitectura funcional](#cap9)
10. [Arquitectura técnica](#cap10)
11. [Modelo multi-tenant](#cap11)
12. [Seguridad](#cap12)
13. [Aspectos legales en España](#cap13)
14. [Modelo de negocio](#cap14)
15. [Plan de ejecución (Niveles A/B/C)](#cap15)
16. [Estimación económica](#cap16)
17. [Análisis de riesgos](#cap17)
18. [Conclusiones y recomendación final](#cap18)

---

<a id="cap1"></a>
## Capítulo 1 — Resumen ejecutivo

### La oportunidad

España atraviesa una expansión real y medible del alojamiento flexible de media estancia. La inversión en residencias de estudiantes (PBSA) alcanzó cerca de 660 M€ en el primer semestre de 2026, el doble que en el mismo periodo de 2025, consolidando a España como el segundo mercado europeo del segmento por detrás de Reino Unido. El déficit estructural supera las 528.000 plazas frente a más de 1,5 millones de estudiantes universitarios presenciales, con el componente internacional creciendo del 7% (2015) al 11% actual (Savills, *Informe PBSA España*, julio 2026). En paralelo, el coliving en Madrid ha pasado de unas 2.000 camas en 2022 a cerca de 10.000 en 2024, con ocupación media del 95%, y el flex living en el conjunto de España —según JLL— duplicará su parque hasta unas 38.700 camas de aquí a 2028.

Ese crecimiento no está siendo absorbido por herramientas construidas para ello. Los PMS dominantes en España (Avantio, Guesty, Hostaway, Lodgify, AvaiBook) nacieron para alquiler vacacional unidad-a-unidad con canal Airbnb/Booking; ninguno modela nativamente la realidad de una operación de coliving o student housing, donde una sola propiedad convive bajo **tres regímenes contractuales distintos** (LAU Temporada, Código Civil por habitaciones, VUT) y donde la unidad de gestión es la habitación, no el piso.

### El problema

Los operadores de coliving y student housing gestionan hoy su operación con una combinación de Excel, WhatsApp, correo y, en el mejor de los casos, un PMS mal encajado que les obliga a duplicar trabajo fuera del sistema para todo lo que no sea reservas y calendario: verificación documental, altas de fianza, triaje de incidencias, convivencia, comunicación multicanal según origen de la reserva.

### La solución propuesta

Resident OS no compite con el PMS: se sitúa como capa de experiencia, cumplimiento declarativo y operación sobre él, con adaptadores hacia los PMS/channel managers relevantes (Guesty, Avantio, Airbnb, Booking) y un motor de configuración por propiedad que declara —no programa— qué régimen legal aplica, qué automatizaciones están activas y qué flujo de datos corresponde a cada caso.

### Beneficios esperados

Reducción de OpEx en verificación documental y triaje de incidencias (los dos casos de IA con ROI más defendible), reducción del tiempo de onboarding de residentes internacionales, trazabilidad centralizada de fianzas y documentación en un mercado donde —como se detalla en el Capítulo 13— la trazabilidad ha dejado de ser opcional.

### Riesgos principales

1. **Foso competitivo delgado.** La lógica de adaptadores y el motor declarativo son replicables por un PMS incumbente con presupuesto (Avantio o Hostaway podrían construir esto como módulo en 12-18 meses).
2. **Los tres regímenes legales sobre los que se construye el producto están bajo presión regulatoria simultánea y activa en 2026** (Capítulos 2, 13 y 17): LAU Temporada con registro estatal obligatorio y fraude de ley perseguido desde enero de 2026; VUT con extinción de licencias confirmada por el Tribunal Constitucional en Barcelona (2028) y réplica en otros municipios; SES.HOSPEDAJES con la AEPD limitando en junio de 2025 justo el mecanismo (escaneo/copia de documento) sobre el que está diseñado el flujo de onboarding actual del prototipo.
3. **El posicionamiento "híbrido" descrito en `domain_context.md` es un riesgo legal y reputacional real**, no solo un matiz de producto, si se comercializa como mecanismo para evitar registro fiscal o policial en lugar de como flexibilidad operativa neutra. Se trata en profundidad en el Capítulo 13.
4. **Ciclo de venta lento con ticket medio bajo** si el ICP no se acota: un operador de 20 habitaciones no paga lo mismo que uno de 300, y el ahorro de OpEx solo es convincente a partir de cierta escala operativa.

### Conclusión ejecutiva

El proyecto tiene sentido como **cuña vertical estrecha**, no como plataforma horizontal. La combinación de motor multi-régimen declarativo + triaje de incidencias por IA + onboarding documental cubre un hueco real que ni los PMS de alquiler vacacional ni los operadores de PBSA institucional (que suelen construir internamente o comprar suites verticales como Yardi/RMS) resuelven bien hoy. Pero el instinto de "MVP para inversores" ya ejecutado (prototipo clicable) debe ir seguido, antes de escalar inversión en ingeniería, de: (a) validación con 1-2 operadores de diseño reales de tamaño medio (50-300 habitaciones), (b) resolución explícita con asesoría legal del posicionamiento del "flujo discreto", y (c) rediseño del flujo de OCR/IDP para cumplir la guía de la AEPD de junio de 2025, que invalida tal cual el patrón "escanear pasaporte y guardarlo" que hoy aparece en la pantalla de onboarding del prototipo.

---

<a id="cap2"></a>
## Capítulo 2 — Análisis del mercado

### 2.1 Tamaño y crecimiento — PBSA (student housing)

| Métrica | Dato | Fuente |
|---|---|---|
| Inversión PBSA España, H1 2026 | ~660 M€ (x2 vs. H1 2025) | Savills, jul. 2026 |
| Posición de España en Europa (PBSA) | 2º mercado, ~12% del volumen europeo (5 años) | Savills |
| Camas operativas (cierre 2025) | 118.762 (+62% en 10 años, desde ~73.200) | Savills |
| Déficit estructural | >528.000 plazas | Savills |
| Estudiantes universitarios presenciales | >1,5 M (peso internacional: 7%→11%, 2015-2026) | Savills |
| Pipeline 2026 | +5.550 camas / 16 residencias (Madrid 5.144, Barcelona 2.635, Valencia 2.388) | Savills |
| Pipeline 2027-2028 | +10.500 camas adicionales | Savills |
| Ocupación invernal (residencias nueva generación) | 95,6% | Savills |
| Yield prime | ~4,5%, estable | Savills |
| Ratio de provisión (camas/estudiante) vs. Europa | Por delante solo de Portugal (6%) e Italia (4%); Reino Unido, 31% | Savills |
| PBSA en ranking de atractivo inversor Europa 2026 | 3er activo, tras centros de datos e infraestructura energética | *Emerging Trends in Real Estate Europe 2026* |

En mayo de 2026 nació AREDE (Asociación Española de Residencias de Estudiantes), con once operadores fundadores —entre ellos RESA, la marca de Azora vía Rockfield Real Estate, y Qurzon Real Estate—, señal de una industria que se institucionaliza rápido. Esto es relevante para Resident OS en dos sentidos: (1) valida el mercado, pero (2) sugiere que el segmento *institucional puro* de PBSA tiende a operar con suites de gestión de propiedad más pesadas (tipo Yardi) o desarrollo interno, no con SaaS ligero — el ICP realista para Resident OS está más en el escalón medio (coliving profesionalizado, gestores multi-propiedad de 20-500 habitaciones) que en el REIT de 3.000 camas.

### 2.2 Tamaño y crecimiento — Coliving y flex living

- Madrid: de ~2.000 camas de coliving (2022) a ~10.000 (2024), ocupación media ~95% (fuente: cobertura sectorial, corroborada en Merca2, jun. 2026).
- Flex living a nivel nacional (JLL, oct. 2025): 19.089 camas operativas actuales → proyección de 38.716 a cierre de 2028. Cinco operadores concentran el 53% del stock (Be Casa 21%, Livensa Living, Cotown Smart Rental 7%, Node Living 7%).
- Inversión en flex living/coliving: entorno de 740-750 M€ solo en el primer trimestre de 2025 según distintas fuentes sectoriales — la dispersión entre fuentes es un síntoma de que el segmento aún no tiene una taxonomía de reporting estandarizada, algo que conviene tener presente al construir métricas propias de "TAM" para un pitch.
- Andalucía concentra el 27% de la inversión nacional en alojamiento flexible y el 40% de las operaciones (Vitur Summit 2026), con Málaga y Sevilla como focos.

### 2.3 La lectura crítica que no aparece en los informes de inversión inmobiliaria

Un ángulo que los informes de consultoras (centrados en yield y absorción) minimizan y que es central para la viabilidad de Resident OS: **el coliving opera en España en una zona gris regulatoria explícita**. No existe marco normativo específico en la mayoría de comunidades autónomas; según cómo se estructure el contrato (temporada, habitaciones, servicios) la actividad tributa distinto, accede a protecciones legales distintas y queda sujeta a licencias distintas (cobertura de Merca2, jun. 2026, sobre la "burbuja del coliving"). Esa ambigüedad ha permitido crecer rápido — y es, en palabras de esa misma cobertura sectorial, "exactamente lo que puede hacer descarrilar a muchos operadores en los próximos tres años". Esto no es un riesgo periférico para Resident OS: es la razón de ser del producto (gestionar la casuística) *y* su mayor fuente de exposición si el producto se percibe como facilitador de la ambigüedad en lugar de gestor de ella. Se retoma en el Capítulo 13.

### 2.4 Contexto macro que empuja la demanda

El déficit nacional de vivienda ronda las 600.000 unidades (2025), con Madrid como región más afectada; el importe medio hipotecario subió un 35% en 2025 y otro 13,7% en 2026 hasta ~224.000 €, expulsando a perfiles jóvenes del mercado de compra y empujando demanda hacia alquiler por habitaciones y coliving. Este viento de cola de demanda es real, pero — advertencia de PM — un viento de cola de demanda de *vivienda* no es automáticamente un viento de cola de demanda de *software de gestión*; el operador solo paga por Resident OS si el dolor operativo (no el dolor de mercado) es agudo.

---

<a id="cap3"></a>
## Capítulo 3 — Problemas del sector

Los problemas reales de un operador de coliving/student housing en España, ordenados por frecuencia con la que aparecen en la práctica del sector:

| Problema | Impacto operativo | Impacto económico |
|---|---|---|
| Verificación documental manual (matrícula, visado, DNI/pasaporte) por email/WhatsApp | Onboarding de 3-10 días, cuello de botella en temporada alta (septiembre) | Camas vacías durante el proceso; coste de personal administrativo dedicado |
| Incidencias reportadas por WhatsApp sin triaje ni SLA | Tiempo de respuesta inconsistente, duplicidad de avisos en zonas comunes | Rotación de proveedores de mantenimiento, insatisfacción → impacto en reseñas/renovación |
| Conciliación de pagos mixtos (Stripe, transferencia, efectivo) sin sistema único | Cierre contable mensual manual, errores de conciliación de fianzas | Horas de administración; riesgo de descuadre en devolución de fianzas |
| Tres regímenes contractuales sobre el mismo activo sin trazabilidad centralizada | Riesgo de aplicar el flujo equivocado (SES.HOSPEDAJES, fianza, factura) a la propiedad equivocada | Exposición sancionadora (Capítulo 13) |
| Comunicación fragmentada por canal de origen (Airbnb, Booking, directa) | El operador no tiene datos de contacto reales del huésped si viene de canal externo | Fricción en emergencias, incapacidad de reclamar directamente |
| Convivencia y zonas comunes sin canal formal | Conflictos entre residentes escalan sin registro | Rotación de residentes, coste de resolución de conflictos |
| Residentes internacionales con fricción de idioma/burocracia | Abandono en el proceso de registro, quejas | CAC efectivo más alto por fricción en conversión |

**Lectura crítica:** de estos siete problemas, solo dos (verificación documental e incidencias) tienen una solución de IA con ROI claramente medible a corto plazo — es exactamente lo que ya identifica `domain_context.md` como enfoque, y es una prioridad acertada. El resto son problemas de **flujo de trabajo y de datos**, no de inteligencia artificial; conviene no dejar que la narrativa de "SaaS con IA" empuje a sobreconstruir capacidades de IA donde el problema real es una tabla bien indexada y un webhook fiable.


---

<a id="cap4"></a>
## Capítulo 4 — Análisis de competencia

No existe hoy en España un competidor directo 1:1 que combine motor multi-régimen + experiencia del residente + IA operativa para coliving/student housing. Eso puede leerse de dos formas opuestas, y las dos son ciertas a la vez: **hay hueco real**, y **también es razonable sospechar que el hueco es estrecho** — si fuera un problema masivo y fácil de monetizar, algún PMS ya lo habría empaquetado como módulo, dado lo maduro que está ese mercado adyacente (ver tabla).

### 4.1 Mapa competitivo

| Categoría | Jugadores relevantes | Qué resuelven bien | Qué dejan sin resolver | Relación con Resident OS |
|---|---|---|---|---|
| PMS / Channel Manager de alquiler vacacional | Avantio (Valencia, comisión 0%, precio bajo petición, foco 100+ propiedades), Guesty (NY/Tel Aviv, desde 16$/mes plan Lite, coste real habitual 200-500€/mes, foco 50+ unidades), Hostaway (Toronto, ~5-10€/unidad/mes estimado, API abierta, 200+ integraciones), Lodgify (Barcelona, desde 280€/mes hasta 20 propiedades + 15€/propiedad adicional, comisión 0% en reserva directa), Smoobu (comisión 0,9%/reserva), AvaiBook (grupo Idealista, precio bajo, 50+ canales), Amenitiz (Barcelona, boutique/rural) | Calendario, channel manager, precio dinámico, motor de reservas | Unidad = piso/apto, no habitación; sin motor multi-régimen; sin triaje IA de incidencias; sin experiencia de convivencia | **Socios vía patrón adaptador, no competidores directos hoy** — pero Avantio y Hostaway, por sede (Valencia) y foco en España respectivamente, son los que con más facilidad podrían construir un módulo de habitaciones/coliving si detectan la demanda |
| Compliance de registro de viajeros (RD 933/2021 / SES.HOSPEDAJES) | Chekin, BookCheckin, CheckinVacacional, Layla | Automatizan check-in online y envío a SES.HOSPEDAJES; algunas ya integran con Mossos d'Esquadra/Ertzaintza | No cubren fianzas Código Civil, incidencias, convivencia ni el resto del ciclo de vida del residente | **Competencia directa en una sola feature** (registro/OCR de huéspedes) — validan que el dolor de cumplimiento es real y ya tiene solventadores especializados |
| Suites enterprise de property management | Yardi, RealPage, MRI (uso típico de operadores PBSA institucionales grandes) | Contabilidad y gestión de activos a escala REIT | Caras, no nativas de la casuística española, ciclo de venta e implementación de meses | Fuera del ICP inicial; compiten solo en el tramo de operadores con >1.000 camas |
| Operadores de coliving con tecnología propia | Habyt (consolidador con trayectoria de M&A y equipo de producto propio), y en menor medida otros operadores grandes | Resuelven su propio caso de uso internamente | No venden a terceros | No son competidores — son clientes potenciales solo si **no** han dado ya el paso de construir internamente; conviene descartar del ICP a los operadores que ya lo hayan hecho |

### 4.2 Lectura crítica

- El precio de los PMS de referencia se mueve en una banda amplia: desde ~5-15€/unidad/mes (Hostaway, AvaiBook) hasta 200-500€/mes de suelo real en Guesty o 280€/mes + 15€/unidad en Lodgify. Esa banda es el ancla mental que un operador ya tiene en la cabeza cuando evalúe el precio de Resident OS (Capítulo 14): si Resident OS se posiciona como complemento, no puede pedir un precio que rivalice con el PMS principal.
- La existencia de jugadores especializados en RD 933/2021 (Chekin, BookCheckin, Layla) es una señal doble: valida que la fricción de compliance documental es real y vendible, pero también significa que **la pieza más fácil de vender de Resident OS ya tiene competencia madura y especializada** — la diferenciación real está en el resto del ciclo de vida (habitaciones, convivencia, triaje de incidencias, multi-régimen), no en el OCR en sí.
- Ningún jugador identificado resuelve el problema *combinado* de: unidad = habitación + tres regímenes simultáneos + experiencia de residente + integración PMS. Ese es el argumento más fuerte a favor de construir Resident OS. El argumento en contra es que ese combinado podría no ser un problema de "una sola plataforma", sino de integración entre herramientas especializadas ya existentes — hipótesis que conviene testar con operadores reales antes de comprometerse a construirlo todo (Capítulo 6).

---

<a id="cap5"></a>
## Capítulo 5 — Propuesta de valor

### Para el operador
Un panel único que declara, por propiedad, qué régimen legal aplica y qué automatizaciones están activas — sin tener que mantener hojas de cálculo paralelas ni memorizar qué piso está en LAU Temporada, cuál en Código Civil y cuál en VUT. Reducción de horas de administración en verificación documental y en triaje de incidencias, que son los dos procesos de mayor fricción medible (Capítulo 3).

### Para el residente
Onboarding más rápido y en un lenguaje humano (no jurídico — regla ya aplicada correctamente en `prompt_prototipo_movil.md`), un único canal de comunicación con el operador y con sus compañeros de piso independientemente de si su reserva llegó por Airbnb, Booking o directa, y claridad sobre accesos y convivencia.

### Diferenciadores frente al resto del mercado

1. **Unidad de gestión = habitación**, no piso — ningún PMS de alquiler vacacional lo modela así de forma nativa.
2. **Motor declarativo multi-régimen** por propiedad (JSON de triggers/actions, no código a medida por tenant).
3. **Patrón adaptador hacia PMS existentes** — no exige "rip and replace" del sistema de canal/calendario ya invertido.
4. **IA acotada a dos casos con ROI defendible** (triaje de incidencias, extracción documental) en lugar de una lista de features de IA vendida por su nombre.

### ¿Existe un moat real? — Evaluación honesta

No al nivel de arquitectura o de feature individual. El patrón adaptador es una decisión de diseño razonable, no una barrera de entrada: cualquier PMS con presupuesto (Avantio o Hostaway son los candidatos más obvios por sede/foco en España) podría construirlo en 12-18 meses si detecta la demanda. El motor declarativo JSON tampoco es defendible como IP. La capa de IA, en esta fase, es una envoltura de producto sobre APIs de terceros (visión, LLM), no un modelo propietario.

Los candidatos a moat real son otros y **tardan en construirse**:

- **Dato propietario de resolución de incidencias** (qué clasificación + qué proveedor + qué SLA funciona mejor por tipo de propiedad/ciudad) — solo aparece tras volumen de uso real; problema de arranque en frío.
- **Coste de cambio operativo**: una vez que los triggers/actions de una propiedad están embebidos en el día a día del operador, migrar tiene fricción — pero esto se gana con retención, no se diseña desde el día uno.
- **Vigencia regulatoria como servicio**: dado el nivel de cambio normativo activo en las tres materias (Capítulo 13), ser el sistema que siempre refleja el estado legal correcto de cada propiedad es un activo defendible — **si y solo si** se sostiene con una función legal/compliance viva dentro de la empresa, no como documentación estática. Esto es coste recurrente, no ventaja gratuita.

**Conclusión del capítulo:** no hay moat de fábrica. Hay una vía razonable hacia un moat basado en datos + retención + vigencia regulatoria, alcanzable solo con ejecución sostenida. Cualquier pitch a inversores que presente el motor declarativo o los adaptadores PMS como "ventaja competitiva defendible" está sobrevendiendo la arquitectura.

---

<a id="cap6"></a>
## Capítulo 6 — Estrategia de producto

### Visión a 5 años
Convertirse en la capa operativa de referencia para alojamiento flexible multi-régimen en España, con expansión natural a mercados con la misma tensión estructural de oferta/demanda y regulación fragmentada — Portugal e Italia son candidatos directos: ambos presentan ratios de provisión de camas PBSA por debajo de España (6% y 4% respectivamente, frente al ~23-25% implícito español) según los datos de provisión europea de Savills, lo que sugiere el mismo patrón de déficit + informalidad que hace atractivo el producto en España.

### Estrategia de entrada al mercado

El ICP inicial correcto no es "cualquier operador de alojamiento flexible", sino uno acotado por tres condiciones simultáneas:

1. **Escala media**: 50-300 habitaciones bajo gestión. Por debajo, el ahorro de OpEx no justifica el precio; por encima, el operador tiende a construir internamente o a comprar suites enterprise (Capítulo 4).
2. **Ya usa un PMS/channel manager**: el patrón adaptador necesita algo a lo que conectarse; vender a alguien que gestiona todo por WhatsApp exige primero convencerle de adoptar un PMS, lo cual no es el negocio de Resident OS.
3. **Exposición real a multi-régimen**: operadores que ya combinan, aunque sea informalmente, habitaciones de curso académico con alguna unidad en VUT o alquiler flexible — el dolor solo es agudo cuando la casuística ya existe.

Geografía de entrada: Madrid y Barcelona concentran la mayoría de la inversión en coliving y PBSA (Capítulo 2) y, no por casualidad, también concentran la mayor intensidad regulatoria (Capítulo 13) — lo que hace de estas dos ciudades a la vez el mercado más grande y el banco de pruebas más exigente para el motor de cumplimiento.

### Riesgo de construir demasiado

- Motor BPMN complejo: descartado correctamente ya en `domain_context.md` a favor de triggers/actions declarativos simples — mantener esa disciplina.
- Matching residente↔habitación (mencionado en el Capítulo 7 del propio encargo): funcionalidad de nivel C, no de MVP; sin datos de comportamiento de residentes no hay señal suficiente para que un matching aporte más que un filtro bien hecho.
- Internacionalización multi-país antes de validar España: prematuro.
- Chatbot conversacional de propósito general: alto coste, ROI incierto (se detalla en el Capítulo 8) frente a los dos casos de IA ya acotados.

### Riesgo de construir demasiado poco

- Un triaje de incidencias que sea solo clasificación por palabras clave no ahorra tiempo real frente a que un humano lea el mensaje — el valor está en la asignación automática de proveedor + prioridad + notificación, no en la etiqueta.
- Un flujo de OCR que, por las restricciones de la AEPD (Capítulo 13), no pueda seguir guardando la imagen del documento tiene que compensar esa restricción con una extracción de datos igual de fiable en el momento — si la extracción en caliente no es robusta, el ahorro de tiempo desaparece y el operador vuelve a teclear a mano.


---

<a id="cap7"></a>
## Capítulo 7 — Definición del producto

Esta sección describe el producto tal como está especificado en los prompts de prototipo y ya parcialmente construido (el prototipo HTML de escritorio cubre Propiedades, Residentes, Incidencias, Finanzas, Integraciones PMS y Ajustes), distinguiendo explícitamente **qué existe hoy**, **qué está especificado pero no construido**, y **qué es aspiracional/roadmap**.

### 7.1 Portal del operador (web, escritorio)

| Módulo | Estado | Función |
|---|---|---|
| Dashboard | Especificado | KPIs consolidados (ocupación, ingresos, alertas de documentación) + log de eventos en tiempo real |
| Propiedades | **Construido** (prototipo) | Bento grid de activos; drawer de configuración con breaker switches para automatizaciones y flags de cumplimiento |
| Residentes | **Construido** (prototipo, como "Residentes"); especificado como "Huéspedes" con más profundidad | Tabla de trazabilidad: origen de reserva, contrato, fianza, documentación |
| Reservas | Especificado, no construido | Relación 1-a-N reserva↔huéspedes; estado de pago consolidado por estancia |
| Incidencias | **Construido** (prototipo) | Kanban de tres columnas con tarjetas de triaje IA |
| Finanzas | **Construido** (prototipo) | Métricas y tabla de transacciones con métodos de cobro mixtos |
| Comunicación y flujos | Especificado, no construido | Consola de tres columnas: chats individuales + muros comunitarios + simulador de push a móvil |
| Integraciones PMS | **Construido** (prototipo) | Tarjetas de adaptador con estado de sincronización: Guesty, Avantio, Airbnb, Booking.com |
| Ajustes | **Construido** (prototipo) | Configuración de tenant, roles, toggles de cumplimiento |

### 7.2 App del residente (móvil, PWA)

Cuatro pestañas — Mi Estancia, Mensajes, Incidencias, Mi Cuenta — con una regla de producto que es, junto con la discreción de etiquetado de régimen legal ya corregida en el panel de operador, la decisión de UX más acertada de todo el encargo: **cero jerga jurídica en el lado del residente**. "Código Civil", "LAU", "SES.HOSPEDAJES" no existen en ese vocabulario; se traducen a "tu habitación", "condiciones acordadas", "registro obligatorio de entrada". Es la separación correcta entre el modelo de datos (que sí necesita la taxonomía legal completa) y la interfaz (que no debe exponerla). Mantener esta disciplina de traducción en cada pantalla nueva que se añada — es fácil que se cuele terminología operativa según crece el producto.

Flujo crítico ya bien resuelto en el prompt de prototipo móvil: el onboarding secuencial para reservas de canal externo (Airbnb) que llegan sin datos de contacto reales, en tres pasos (contacto → identidad OCR → validación de fechas) con desbloqueo permanente del resto de la app al completar. El diseño de "llave física vs. digital" con persistencia de estado ("marcar como recogida") es sólido y evita que el residente tenga que releer instrucciones cada vez que abre la app.

### 7.3 Gestión documental

Especificado como OCR/IDP de un solo paso. **Este es el punto de mayor fricción entre lo especificado/construido y lo legalmente viable a partir de junio de 2025** — se desarrolla en detalle en el Capítulo 13, pero el resumen operativo es: el flujo debe rediseñarse para extraer datos del documento en el momento (OCR en cliente o en un servicio efímero) y **no persistir la imagen del documento**, sustituyendo el mensaje actual del prototipo ("Datos cifrados bajo normativa GDPR. Almacenamiento local seguro.") por uno que refleje con precisión qué se guarda — porque tal y como está redactado hoy, sugiere que se conserva algo (una copia procesada) que la AEPD ha dicho explícitamente que no se puede conservar.

### 7.4 Gestión de incidencias

Kanban de tres columnas (construido), con triaje por IA (clasificación + urgencia + asignación de proveedor) y badge de "publicado en el muro común" cuando el residente marca la incidencia como zona común. Detalle de valor real: el copywriting humano del lado residente ("Ya estamos localizando al técnico disponible más cercano" en vez de "Encolando orden de trabajo") es coherente con el resto del sistema y no debería perderse al construir el backend real.

### 7.5 Mensajería y comunidad

Especificado, no construido: consola de tres columnas para el operador (chats individuales + muros de convivencia por piso), botonera de disparadores contextual según canal de origen del huésped, y simulador de notificaciones push. Es la pieza de mayor complejidad de estado compartido (mensajes que aparecen simultáneamente en operador y residente, inyección automática de avisos de incidencias comunes en el muro) — candidata natural a WebSockets o un proveedor gestionado (Pusher/Ably) antes que a polling.

### 7.6 Automatización

Motor declarativo de triggers y actions en JSON, deliberadamente simple (no BPMN) según `domain_context.md`. Acierto de diseño: mantiene el coste de mantenimiento bajo y hace que cada propiedad sea "configuración", no "código". El riesgo a vigilar es el clásico de los motores de reglas: sin límites claros, el JSON de triggers/actions tiende a crecer hasta convertirse en un lenguaje de programación mal diseñado. Conviene fijar desde el principio un catálogo cerrado de triggers y actions soportados, no un sistema abierto.

### 7.7 Inteligencia artificial

Se trata en profundidad en el Capítulo 8.

### 7.8 Comunidad y matching

El muro de convivencia por piso está especificado y es de complejidad moderada. El **matching residente↔habitación** mencionado en la sección 7 del encargo original es, con la información disponible hoy, una funcionalidad de Nivel C (Capítulo 15): sin histórico de comportamiento de residentes no hay señal de entrenamiento razonable, y construirlo antes de tener datos reales es construir sobre una hipótesis no validada.

### 7.9 Integraciones

Patrón adaptador con modelo de datos canónico propio, ya reflejado en el prototipo con tarjetas de estado de sincronización para Guesty, Avantio, Airbnb y Booking.com. Este patrón es la decisión arquitectónica más importante de todo el producto (se desarrolla en el Capítulo 10) porque es lo que permite que Resident OS no compita con el PMS existente del operador, sino que se apoye en él.

---

<a id="cap8"></a>
## Capítulo 8 — Inteligencia artificial

Análisis honesto: de los seis casos de uso de IA mencionados en el encargo (chatbot contextual, RAG, clasificación de incidencias, traducción automática, OCR documental, matching, predicción de conflictos, recomendaciones — ocho en realidad), **solo dos tienen ROI defendible a corto plazo con la información disponible hoy**.

| Caso de uso | Complejidad | Coste (orden de magnitud) | ROI esperado | Veredicto |
|---|---|---|---|---|
| Clasificación/triaje de incidencias (texto + visión) | Media | Bajo — API de visión/LLM por incidencia, coste por llamada del orden de céntimos | Alto — sustituye lectura y enrutado manual, con SLA medible | **Construir ya.** Es el caso de uso con ROI más claro de todo el producto |
| OCR/IDP de documentos de identidad | Media-Alta (por las restricciones legales del Cap. 13, no por la tecnología) | Bajo en tecnología, medio en rediseño de flujo para cumplir minimización de datos | Alto si se resuelve bien el rediseño; nulo o negativo si se lanza tal cual está hoy especificado | **Construir, pero solo tras el rediseño legal** — ver Capítulo 13 |
| Traducción automática | Baja | Bajo (APIs de traducción maduras y baratas) | Medio — relevante para el 11% de estudiantes internacionales y para VUT | Construir en Nivel B; no es diferenciador pero sí tabla de apuestas ("hygiene feature") |
| Chatbot contextual / RAG sobre normas de convivencia y contrato | Alta | Medio-alto (mantenimiento de base de conocimiento por tenant, evaluación continua de calidad de respuesta) | Incierto — reduce consultas repetitivas, pero el volumen por propiedad de 50-300 habitaciones puede no justificar el coste de mantenerlo fiable | **Nivel C.** Fácil de vender en un pitch, difícil de mantener con calidad; no construir antes de tener los dos casos base sólidos |
| Matching residente↔habitación | Alta | Alto (requiere datos de comportamiento histórico) | Sin datos de entrenamiento propios, no hay ROI evaluable hoy | **No construir en el MVP.** Es una promesa de roadmap, no una feature |
| Predicción de conflictos de convivencia | Muy alta | Alto, y con un problema añadido: falsos positivos generan fricción con residentes reales | Especulativo | **Descartar como prioridad**; revisar solo si aparece con volumen y datos reales en Nivel C |
| Recomendaciones (zonas, servicios) | Baja | Bajo | Bajo | Baja prioridad; no vender como IA diferenciadora |

### Consideración regulatoria que cambia la fecha de todo lo anterior

El Reglamento (UE) 2024/1689 (*EU AI Act*) tiene aplicación por fases. Las obligaciones de transparencia del artículo 50 (etiquetar contenido generado por IA, identificar chatbots como tales ante el usuario) entran en vigor el **2 de agosto de 2026** — dentro de pocos días desde la fecha de este informe — y afectan directamente a cualquier chatbot conversacional que se construya. La obligación de formación/alfabetización en IA del artículo 4 está activa desde febrero de 2025. Las obligaciones más pesadas para sistemas de alto riesgo del Anexo III (que podrían alcanzar a sistemas de verificación de identidad o a sistemas que condicionan el acceso a servicios esenciales, categoría en la que un IDP de acceso a vivienda podría entrar en una lectura estricta) **aparentemente se han aplazado a diciembre de 2027** mediante el paquete Digital Omnibus, acordado entre Parlamento y Consejo en mayo de 2026 tras el acuerdo del Consejo de marzo de 2026 — pero dado que hay fuentes que no reflejan aún ese aplazamiento, este punto debe confirmarse con asesoría legal antes de fijar el roadmap de IA de Nivel B/C, no darse por hecho a partir de este informe.

**Recomendación de producto:** construir los dos casos de ROI claro (triaje + OCR-rediseñado) como núcleo de Nivel A/B, tratar traducción como feature de higiene en Nivel B, y no comprometer roadmap ni discurso de inversores con chatbot/RAG, matching o predicción de conflictos hasta no tener volumen real de datos y claridad regulatoria del AI Act.


---

<a id="cap9"></a>
## Capítulo 9 — Arquitectura funcional

### 9.1 Dominios funcionales

| Dominio | Responsabilidad | Entidades clave | Dependencias críticas |
|---|---|---|---|
| **Identidad y Tenant** | Autenticación, autorización, aislamiento de tenant | Tenant, Usuario, Rol | Base de todo lo demás; sin esto no hay aislamiento GDPR (Cap. 11-12) |
| **Portafolio** | Propiedades, habitaciones, configuración declarativa por activo | Propiedad, Habitación, ConfiguraciónPropiedad (JSON triggers/actions) | Alimenta al dominio de Cumplimiento (qué régimen aplica a qué unidad) |
| **Contratos y Regímenes** | Modela LAU Temporada, Código Civil, VUT como tipos de contrato con reglas propias | Contrato, RégimenLegal, Causa/Justificante | Es el corazón del producto — el resto de dominios lo consultan, no lo duplican |
| **Residentes y Reservas** | Ciclo de vida del huésped/residente, relación reserva↔residentes (1-a-N) | Reserva, Residente, CanalOrigen | Depende de Contratos y Regímenes para saber qué documentación exigir |
| **Documentación** | Captura y verificación de identidad, extracción OCR | SolicitudVerificación, DatoExtraído (**nunca** ImagenDocumento persistida — Cap. 13) | Servicio de IA (Cap. 8) + Cumplimiento |
| **Cumplimiento** | Flags por propiedad (SES.HOSPEDAJES, fianza autonómica, tasa turística), trazabilidad y auditoría | RegistroEnvíoSES, DepósitoFianza, LogAuditoría | Consume de Contratos, Documentación y Portafolio; es el dominio que más cambia con la normativa (Cap. 13) — debe diseñarse para cambiar sin desplegar código (reglas versionadas, no hardcodeadas) |
| **Incidencias** | Ciclo de vida de averías, triaje IA, muro común | Incidencia, Categoría, Proveedor, EstadoSLA | Servicio de IA para clasificación/urgencia |
| **Comunicación** | Mensajería 1:1 y muros comunitarios, notificaciones push | Conversación, Mensaje, Notificación | Requiere canal en tiempo real (WebSockets/proveedor gestionado) |
| **Finanzas** | Pagos mixtos (Stripe + manual), conciliación, devolución de fianzas | Transacción, MétodoPago, EstadoConciliación | Integración con Stripe Connect/similar; ver matices en Cap. 13 sobre registro de pagos manuales |
| **Integraciones PMS** | Adaptador + modelo canónico hacia Guesty/Avantio/Airbnb/Booking | AdaptadorPMS, MapeoCanónico, ColaSincronización | Ejecución asíncrona obligatoria (mandato del encargo); es la superficie de mayor riesgo de fallos silenciosos si no hay observabilidad dedicada |

### 9.2 Flujo crítico de ejemplo — alta de un residente por canal externo

1. Webhook de reserva llega desde el adaptador PMS (Airbnb/Booking) → cola asíncrona → dominio Residentes y Reservas crea reserva provisional con datos parciales.
2. Dominio Contratos y Regímenes determina, a partir de la configuración de la propiedad, qué régimen aplica y qué documentación es obligatoria (causa de temporada, fianza, SES.HOSPEDAJES sí/no).
3. App del residente solicita los datos que faltan (Capítulo 7.2) y dispara verificación documental — el dominio Documentación **extrae y descarta la imagen**, persistiendo solo los campos exigidos por el Anexo I del RD 933/2021 cuando aplica.
4. Dominio Cumplimiento decide, según el flag de la propiedad, si se genera el envío a SES.HOSPEDAJES, y registra el evento en el log de auditoría exista o no ese envío — **la auditoría debe registrar la decisión de no enviar tanto como la de enviar**, porque en una inspección la pregunta no es solo "¿enviasteis el parte?" sino "¿por qué no aplicaba?".
5. Dominio Incidencias y Comunicación quedan disponibles solo tras completar el onboarding — coherente con el bloqueo secuencial ya especificado en `prompt_prototipo_movil.md`.

---

<a id="cap10"></a>
## Capítulo 10 — Arquitectura técnica

Restricciones mandatorias del encargo: cómputo stateless en contenedores (Docker/Nginx), PostgreSQL con esquemas por tenant o RLS, patrón adaptador con modelo canónico y colas asíncronas para PMS externos, backend en .NET o Node.js, puertos 8080/3000/8090 no disponibles en el entorno de desarrollo local del usuario.

### 10.1 Backend — Node.js vs .NET

| Criterio | Node.js (NestJS + TypeScript) | .NET (ASP.NET Core) |
|---|---|---|
| Velocidad de desarrollo en fase MVP/Piloto | Alta — tipado compartido con frontend, ecosistema enorme para SDKs de PMS/OCR/IA | Media-alta — más ceremonia inicial, gran productividad una vez montado |
| Talento disponible en España a coste de startup temprana | Amplio en TS/Node a nivel SMB/startup | Amplio pero más orientado a consultoría/enterprise, coste medio algo mayor en early-stage |
| Robustez para multi-tenant a escala | Buena con disciplina (NestJS + Prisma/TypeORM + RLS) | Muy buena de fábrica (EF Core, tipado fuerte, DI nativa) |
| Coherencia con el resto del stack ya construido | Alta — el prototipo actual es HTML/CSS/JS vanilla; continuidad natural hacia Node/TS | Ninguna hoy — supondría introducir un segundo lenguaje/runtime en el equipo |
| Idoneidad para colas asíncronas + adaptadores REST/webhook (mandato del encargo) | Nativa | Nativa (igual de capaz) |

**Recomendación:** Node.js con NestJS y TypeScript de extremo a extremo (backend, y opcionalmente frontend en Next.js/React) para Niveles A y B, por continuidad con el prototipo existente y por velocidad de iteración con equipo reducido. .NET queda como alternativa legítima si el equipo de contratación se orienta hacia ese perfil o si un cliente enterprise de Nivel C lo exige contractualmente — no hay razón técnica de peso para descartarlo, solo de continuidad y coste de arranque.

### 10.2 Resto del stack

| Capa | Recomendación | Alternativa | Justificación |
|---|---|---|---|
| Frontend web operador | React + Next.js | Vanilla JS (continuidad directa del prototipo) | Next.js aporta routing y SSR si el portal crece; vanilla JS es válido para mantener velocidad si el equipo es de 1-2 personas |
| App residente | PWA (ya es la dirección tomada en `domain_context.md` y en el prototipo) | React Native / Flutter | PWA evita fricción de instalación para huéspedes de estancia corta (crítico para VUT/turismo) y reduce el coste de mantener dos codebases nativas; nativo solo se justifica si se necesita Bluetooth de bajo nivel para cerraduras inteligentes de forma más robusta que Web Bluetooth |
| Base de datos, Auth y Storage | **Supabase** (ya adoptado) — Postgres + RLS + Auth + Storage en una sola plataforma gestionada | Componentes separados (RDS/Cloud SQL + Auth0/Clerk + S3) | Consolidar los tres en un solo proveedor reduce superficie de integración y coste en Niveles A/B (Cap. 16.3); el mandato de RLS del encargo encaja de forma nativa. Migrar a componentes separados solo se justifica en Nivel C si un cliente exige aislamiento de infraestructura más allá de lo que ofrece el plan Team de Supabase |
| Cola asíncrona (adaptadores PMS) | Ninguna todavía — los adaptadores PMS son hoy stubs de interfaz canónica sin cola real | RabbitMQ o SQS gestionado cuando haya integración real | Introducir cola de mensajería solo cuando el primer adaptador PMS real de Nivel B lo requiera (Cap. 15); Kafka sigue siendo sobreingeniería para el volumen esperado |
| Despliegue | **Railway** (ya adoptado) — contenedor único Docker para la API Fastify | Fly.io / Render | Railway encaja con el mandato de contenedor único del encargo y mantiene el coste bajo en Niveles A/B (Cap. 16.3); revalorar si Nivel C necesita múltiples réplicas o regiones |
| Documentos de identidad | Supabase Storage con URLs firmadas de vida corta — **sin persistir la imagen tras la extracción OCR** | Proveedor de IDP dedicado (Veriff/Onfido/Didit) en Nivel C | Ver Cap. 13.1 (obligación AEPD) y Cap. 16.2 (coste de un proveedor dedicado, muy superior al de la extracción ligera) |
| Observabilidad | **Sentry** (ya adoptado, nivel gratuito) para errores; OpenTelemetry + stack más completo (Grafana Cloud/Datadog) como evolución en Nivel C | Autoalojado | Sentry cubre el trazado de errores desde el día uno (Cap. 16.3); la superficie de mayor riesgo operativo (adaptadores PMS asíncronos y envíos a SES.HOSPEDAJES) necesitará trazas distribuidas más completas en cuanto haya integraciones PMS reales, no solo captura de excepciones |

### 10.3 Nota sobre el entorno local

Los puertos 8080, 3000 y 8090 están reservados en el entorno de desarrollo del usuario. Cualquier `docker-compose.yml` o configuración de desarrollo debe mapear los servicios a puertos alternativos (por ejemplo, API en 4000, frontend en 4173/5173 según herramienta, adminer/DB tooling en 4433 o similar) — detalle menor pero que conviene fijar como convención de equipo desde el primer commit de infraestructura para evitar fricción recurrente.

---

<a id="cap11"></a>
## Capítulo 11 — Modelo multi-tenant

### 11.1 Comparativa

| Estrategia | Complejidad operativa | Coste de infraestructura | Aislamiento | Facilidad de mantenimiento (migraciones) |
|---|---|---|---|---|
| Base de datos compartida + RLS | Baja | Bajo (una instancia sirve a todos los tenants) | Bueno si la política RLS está bien probada; riesgo si hay un bug de política | Alta — una sola migración afecta a todos |
| Esquema por tenant | Media | Medio (más objetos, mismo motor) | Muy bueno — aislamiento a nivel de esquema, más difícil de vulnerar por error de aplicación | Media — hay que propagar migraciones esquema a esquema |
| Base de datos por tenant | Alta | Alto (una instancia o al menos una BD lógica por tenant) | Máximo | Baja a partir de decenas de tenants — migraciones y backups se multiplican |

### 11.2 Recomendación por fase

- **Nivel A/B (MVP y piloto, pocos tenants):** base de datos compartida con RLS. Es la opción de menor coste operativo y la que permite iterar el esquema con más velocidad mientras el modelo de datos todavía cambia semana a semana. El mandato del encargo permite explícitamente RLS como alternativa a esquemas separados, y en esta fase es la elección correcta.
- **Nivel C (escala, clientes enterprise o con exigencias contractuales de aislamiento):** modelo híbrido — RLS por defecto, con la opción de migrar un tenant concreto a esquema dedicado cuando el contrato o el volumen lo justifiquen. Aislamiento por base de datos completa se reserva para el caso límite de un cliente que lo exija explícitamente por auditoría propia; no debe ser el default por el coste de mantenimiento que implica a partir de cierto número de tenants.

**Punto crítico de seguridad:** la política RLS debe probarse con tests automatizados que verifiquen fuga de datos entre tenants en cada PR que toque el esquema — no basta con confiar en que la política esté bien escrita una vez; es el tipo de fallo que no se detecta en desarrollo normal y que solo aparece con datos reales de dos tenants distintos coexistiendo.


---

<a id="cap12"></a>
## Capítulo 12 — Seguridad

| Área | Recomendación | Nota |
|---|---|---|
| Autenticación | Proveedor gestionado (OAuth2/OIDC), MFA obligatorio para roles de operador | Evita reinventar la pieza de mayor riesgo con equipo reducido |
| Autorización | RBAC por tenant y por rol (Property Manager, Admin, Operaciones, Solo-lectura/Auditoría) | El rol de auditoría de solo lectura es importante de cara a una inspección — alguien externo debe poder revisar sin poder modificar |
| Auditoría | Log inmutable de toda decisión de cumplimiento (envíos SES.HOSPEDAJES realizados **y** omitidos, cambios de régimen de una propiedad, accesos a documentación de identidad) | Ver Capítulo 9.2 — registrar el "por qué no aplicaba" es tan importante como registrar el "se envió" |
| Cifrado | En tránsito (TLS 1.2+) y en reposo (cifrado de disco + cifrado a nivel de campo para datos de contrato/identidad) | Estándar, no negociable dado el tipo de dato |
| Protección documental | URLs firmadas de vida corta para cualquier documento almacenado; **ningún documento de identidad debe persistirse tras la extracción OCR** | Ver Capítulo 13.6 — esto no es una opción de diseño, es un requisito derivado de la nota de la AEPD de junio de 2025 |
| Aislamiento entre tenants | Tests automatizados de fuga de datos en cada PR que toque el esquema (Cap. 11) | El fallo típico de RLS no aparece en desarrollo, aparece con datos reales de dos tenants coexistiendo |
| Gestión de secretos | Vault gestionado (no variables de entorno en texto plano en el repositorio ni en el pipeline de CI) | Básico pero frecuentemente descuidado en fases tempranas |
| Terceros (IA/OCR) | DPA (Data Processing Agreement) firmado con cada proveedor; verificar residencia de datos dentro del EEE o cláusulas contractuales tipo si no la hay | Ver Capítulo 13.1 |
| Auditoría externa | Pentest antes de manejar datos reales de residentes en Nivel B (no esperar a Nivel C) | El piloto real ya maneja documentos de identidad y pagos — el umbral de riesgo salta en el momento en que se pasa de datos de demo a datos reales, no en el momento en que se alcanza escala |

---

<a id="cap13"></a>
## Capítulo 13 — Aspectos legales en España

Este es el capítulo con más movimiento normativo activo del informe. Tres de las cuatro materias que siguen han cambiado o se han clarificado en los últimos 13 meses (junio 2025 – julio 2026), y una quinta (AI Act) cambia dentro de la semana en que se escribe esto. Se trata cada materia con la fecha de la fuente para que quede claro qué es vigente y qué conviene reverificar antes de tomar decisiones de arquitectura o de negocio.

### 13.1 RGPD / LOPDGDD — el hallazgo que obliga a rediseñar el onboarding

**Este es el punto más importante de todo el capítulo.** El 17 de junio de 2025 la AEPD publicó una nota dirigida expresamente a titulares de actividades de hospedaje: **no está permitido solicitar ni conservar copia, fotocopia, foto o escaneo del DNI/NIE/pasaporte**, ni siquiera para cumplir el RD 933/2021, por vulnerar el principio de minimización de datos del art. 5.1.c RGPD — el documento completo contiene más datos de los exigidos por la norma (fotografía, fecha de caducidad, CAN, filiación). La verificación debe hacerse por comprobación visual (presencial) o, en canal online, mediante certificados digitales, cotejo con el medio de pago, o códigos de verificación por SMS/email. Ya hay sanción real conocida: un hotel de cuatro estrellas en Cataluña, multado con más de 5.000 € por obligar a un cliente a escanear su DNI.

Esto afecta directamente al flujo insignia del prototipo actual: la pantalla de "Escanear y validar" pasaporte con el mensaje "Datos cifrados bajo normativa GDPR. Almacenamiento local seguro." tal y como está especificada hoy **no es defendible si ese "almacenamiento" incluye la imagen del documento**. La corrección no es cosmética, es arquitectónica:

- El OCR debe procesar la imagen de forma efímera (en cliente o en un servicio backend que no persiste el binario), extrayendo únicamente los campos del Anexo I del RD 933/2021 (u otros campos contractuales necesarios).
- La imagen debe descartarse inmediatamente después de la extracción — no "cifrada y guardada", sino no guardada.
- El copy de la app debe reflejar esto con precisión ("Verificamos tu documento al momento; no conservamos una copia") en lugar de sugerir retención cifrada, que es exactamente lo que la AEPD ha dicho que no se puede hacer.
- Dado que esta nota es de junio de 2025 y no aborda explícitamente flujos de OCR automatizado (se centra en "copia"), el diseño "extraer y descartar" es la lectura más prudente pero **debe validarse con un DPO o abogado de protección de datos antes de lanzar Nivel B** — no es una interpretación jurisprudencial consolidada, es la aplicación razonable de un principio a un caso que la AEPD no ha resuelto todavía de forma explícita.

Además: cualquier proveedor de OCR/IA fuera del Espacio Económico Europeo requiere DPA y, si aplica, cláusulas contractuales tipo para transferencia internacional — a verificar según el proveedor final elegido en el Capítulo 8.

### 13.2 SES.HOSPEDAJES / RD 933/2021 — alcance real

El RD 933/2021 aplica a quien ejerza **actividad de hospedaje**, de forma profesional o no: hoteles, apartamentos, hostales, pensiones, camping, VUT/VFT, y también operadores turísticos y plataformas digitales de intermediación. Vigente desde el 2 de enero de 2023, plenamente exigible y sancionable desde el 2 de diciembre de 2024. Retención mínima de los datos: 3 años desde la salida del huésped. Sanciones de 100 € (leve) a 600.000 € (muy grave) bajo la Ley Orgánica 4/2015 de Seguridad Ciudadana.

El punto de diseño clave, ya bien intuido en `domain_context.md`, es que **la obligación depende de la naturaleza real de la actividad, no de cómo la etiquete el operador** — un alquiler de habitación genuinamente sujeto a Código Civil (convivencia estable, no hospedaje turístico) no es "actividad de hospedaje" y por tanto el flag `ses_hospedajes_active = false` es correcto y defendible. El problema aparece únicamente si ese flag se usa para reclasificar una actividad que, por sus hechos (rotación de huéspedes de pocos días, sincronización con Airbnb/Booking), sí es hospedaje. Se retoma en 13.5.

### 13.3 LAU Temporada — el pilar bajo mayor presión regulatoria activa

La Ley 12/2023 (Ley por el Derecho a la Vivienda) introdujo topes de precio en zonas de mercado tensionado para grandes tenedores. Desde entonces, el uso del contrato de temporada (art. 3 LAU) para eludir esos topes y las prórrogas obligatorias es una práctica identificada activamente por la administración como fraude de ley cuando la causa de temporalidad no es real ni demostrable. Estado a julio de 2026:

- **Desde el 1 de julio de 2025**, existe obligación de registrar este tipo de contratos en un registro estatal — la trazabilidad documental ha dejado de ser opcional.
- **Cataluña** (Decreto-ley 6/2024 y Decreto-ley 1/2025, de 28 de enero) endurece especialmente: si el contrato no hace constar explícitamente la finalidad temporal con causa documentada, se presume alquiler de vivienda habitual con todas sus protecciones (prórrogas de 5-7 años, fianza de una mensualidad). El **empadronamiento del inquilino se trata como "prueba reina" de fraude** en la jurisprudencia de Barcelona de 2026. El ayuntamiento de Barcelona ha intensificado en 2026 las inspecciones aleatorias en portales inmobiliarios.
- Sanciones reportadas por fuentes sindicales de hasta 900.000 € en los casos más graves, denunciables desde enero de 2026 (cifra a tratar como techo reportado, no como sanción típica).
- A nivel estatal, una proposición de ley específica sobre esta materia seguía pendiente de aprobación definitiva a finales de 2025 pese al acuerdo entre varios partidos — conviene reverificar su estado antes de fijar el diseño final del módulo de causa/justificante.

**Implicación de producto — y, en este caso, una buena noticia:** la exigencia de `domain_context.md` de adjuntar obligatoriamente justificante de causa (matrícula, visado) para LAU Temporada es exactamente el tipo de rastro documental que reguladores y jueces están exigiendo ahora. Bien ejecutado y comunicado, esto es un diferenciador defendible frente a operadores que no lo hacen ("contratos de temporada con evidencia auditable" es un argumento de venta legítimo). Mal ejecutado — si el sistema permite generar el contrato sin causa real solo porque el operador lo pide — el producto se convierte en instrumento de la práctica que se está persiguiendo. Recomendación de Nivel B: un control de plausibilidad (p. ej., alertar si el mismo residente encadena contratos de temporada sucesivos en la misma habitación durante más de 11-12 meses, patrón que la propia jurisprudencia identifica como indicio de fraude) convierte al motor de cumplimiento en salvaguarda en lugar de en instrumento pasivo.

### 13.4 VUT — contracción confirmada en el mercado de entrada

Barcelona no renovará ninguna de sus ~10.000 licencias VUT, con extinción completa en noviembre de 2028 — medida confirmada por el Tribunal Constitucional el 13 de marzo de 2025 (validando el Decreto-ley 3/2023 de la Generalitat). L'Hospitalet de Llobregat y Cornellà de Llobregat han anunciado que seguirán el mismo camino. Hay cobertura muy reciente (últimos días de julio de 2026) sobre un posible movimiento a nivel de Gobierno central para restringir el alquiler turístico de forma más amplia — dado lo reciente y no confirmado de esa pieza concreta, tratarla como desarrollo a vigilar, no como hecho consumado.

**Implicación de producto:** no diseñar el módulo VUT asumiendo que es un régimen estable a 5 años en el mercado de entrada (Barcelona). Al contrario: construir el flujo de **migración de régimen** (de VUT a Código Civil/coliving de media estancia, por ejemplo) como funcionalidad explícita de Nivel B convierte una amenaza de mercado en una razón concreta para que un operador con exposición VUT en Barcelona adopte Resident OS antes de 2028.

### 13.5 Fianzas y depósitos autonómicos — más ambiguo de lo que el prototipo asume

El principio general es que un arrendamiento de habitaciones genuinamente sujeto a Código Civil no está obligado a depositar fianza en el organismo autonómico (IVIMA/Agencia de Vivienda Social en Madrid, INCASÒL en Cataluña, etc.). Pero **una sentencia del Juzgado de lo Contencioso-Administrativo nº 9 de Madrid (nº 225/2025, de 9 de julio de 2025)** confirmó la legalidad de una sanción a un operador por no depositar dos mensualidades de fianza en un alquiler de habitaciones a estudiantes, al entender la Comunidad de Madrid que ese arrendamiento encaja en el art. 3.2 LAU ("uso distinto de vivienda") y no en Código Civil puro — aunque el propio juzgado reconoció "dudas jurídicas razonables" sobre el régimen aplicable (por eso no impuso costas).

**Implicación de producto:** el toggle "Depósito legal en cámara autonómica — No aplica, régimen exento" que hoy aparece por defecto en OFF para propiedades de Código Civil en el prototipo **asume una clasificación que, al menos en Madrid y para alquiler a estudiantes, ya no es pacífica**. No se trata de invertir el valor por defecto sin más, sino de que el sistema deje registrada la base de esa decisión (el flag no debería ser un simple booleano sino un booleano + justificación auditable), exactamente con la misma lógica de trazabilidad que ya se aplica en el Capítulo 9.2 al envío de SES.HOSPEDAJES.

### 13.6 El "modelo híbrido" — la pieza que exige más cuidado que ninguna otra en este informe

`domain_context.md` describe explícitamente un "Flujo Discreto/Exento" que "no dispara webhooks policiales" y que permite "registrar pagos manuales en efectivo o transferencias genéricas sin generar tracking fiscal". Hay que separar con precisión dos cosas que ese párrafo mezcla:

**Lo que es legítimo y defendible:** un piso genuinamente arrendado por habitaciones bajo Código Civil, sin actividad turística real, no tiene por qué activar SES.HOSPEDAJES (13.2) ni generar la misma documentación fiscal automatizada que una reserva cobrada por Stripe con factura — y registrar un pago en efectivo entre compañeros de piso es una funcionalidad neutra que cualquier herramienta de gestión seria soporta (devoluciones, repartos de fianza, pagos parciales). El software siendo "agnóstico" en ese sentido, como pide `domain_context.md`, es una decisión de diseño razonable: la responsabilidad de declarar ingresos es del operador, no del proveedor de software, del mismo modo que una hoja de cálculo no es responsable de lo que alguien haga con ella.

**Lo que deja de ser defendible y pasa a ser un riesgo real para la empresa:** el momento en que esa misma funcionalidad se diseña, documenta o vende explícitamente **con el propósito articulado de evitar registro policial o trazabilidad fiscal** en propiedades cuya actividad real sí es de hospedaje/turística. Eso ya no es una herramienta neutra mal etiquetada — es, en la práctica, el mismo patrón de "forma sobre sustancia" que los tribunales y reguladores españoles están persiguiendo activamente ahora mismo en LAU Temporada (13.3), en la clasificación de fianzas (13.5) y en la propia definición de "hospedaje" del RD 933/2021 (13.2). Los tres reguladores distintos han convergido, en los últimos doce meses, en el mismo criterio: lo que importa es la actividad real, no la etiqueta que le pone el contrato o el software. Un motor de configuración que ayuda activamente a que la etiqueta no coincida con la actividad real hereda ese mismo riesgo, multiplicado, porque además es la propia empresa de software —no solo el operador— quien queda expuesta si se demuestra que el diseño estaba orientado a ese fin. A nivel más inmediato y menos dramático: cualquier procesador de pagos serio (Stripe incluido) prohíbe en sus términos de servicio facilitar el ocultamiento de ingresos, y una plataforma que se posicione así frente a inversores o en materiales comerciales se expone a un cierre de cuenta o a una diligencia debida fallida mucho antes de llegar a un problema estrictamente penal.

**Recomendación concreta, en línea con el mismo criterio que ya se aplicó correctamente al etiquetado de la UI** (sustituir "Exento" por "Régimen: Habitación" en el selector visible, según ya se corrigió en una iteración anterior de este mismo proyecto): aplicar la misma disciplina un nivel más abajo, en la documentación interna y en cualquier material de producto o inversión. "Flujo discreto que no dispara webhooks policiales, sin tracking fiscal" se convierte en algo como "modo de registro flexible para regímenes no sujetos a RD 933/2021, con soporte para métodos de cobro no bancarizados" — describe exactamente la misma funcionalidad, de forma verificablemente cierta, sin articular la evitación de una obligación como el propósito de la función. Y, como ya se apunta en 13.3 y 13.5, añadir al propio motor de cumplimiento un control de plausibilidad que compare la clasificación declarada de una propiedad contra sus datos reales de reservas (patrones de estancia corta sincronizados desde Airbnb en una propiedad marcada "Código Civil / exento", por ejemplo) convierte esta zona de riesgo en un argumento de venta ("cumplimiento por diseño") en lugar de en un pasivo oculto.

### 13.7 Cuándo se necesita asesoría legal especializada — checklist

- Antes de lanzar el flujo de OCR/IDP rediseñado (13.1): validación por un DPO o abogado de protección de datos de que el patrón "extraer y descartar" cumple la nota de la AEPD de junio de 2025.
- Antes de documentar o comercializar el "modo de registro flexible" (13.6): revisión de cualquier material de producto, contrato con operadores o documento dirigido a inversores.
- Al fijar qué constituye "causa" suficiente para LAU Temporada y cómo se audita (13.3).
- Al redactar los DPA con proveedores de IA/OCR fuera del EEE (13.1).
- Al decidir el comportamiento por defecto del flag de fianza para Código Civil dado el precedente de julio de 2025 en Madrid (13.5), y su posible extensión a otras comunidades autónomas.
- Antes de que cualquier documento que use lenguaje como "operativa en B o gris" (presente en el propio encargo original de este proyecto) circule fuera del equipo fundador.


---

<a id="cap14"></a>
## Capítulo 14 — Modelo de negocio

### 14.1 Opciones de pricing evaluadas

| Modelo | A favor | En contra | Veredicto |
|---|---|---|---|
| Por habitación | Se alinea con la unidad de gestión real del producto (Cap. 7) y escala de forma predecible con el tamaño del operador | Ninguno relevante | **Componente principal recomendado** |
| Por residente | Se alinea con "uso real" | Alta rotación en student housing distorsiona el coste mes a mes; complica proration y factura previsible | Descartado como base — genera fricción de facturación sin beneficio claro |
| Por propiedad | Simple de entender | Penaliza a operadores con propiedades pequeñas de pocas habitaciones frente a los de propiedades grandes | Descartado como base única |
| Por operador (fee plano) | Predecible para el cliente | No captura el valor real (un operador de 300 habitaciones consume mucho más que uno de 30) | Válido solo como componente base de plataforma, no como modelo único |
| Freemium | Reduce fricción de entrada | El producto requiere configuración por régimen legal y onboarding consultivo por propiedad — no es un producto de adopción viral self-serve | **No recomendado** en esta fase; el coste de servir un tenant gratuito con soporte de configuración no es trivial |
| Setup fee | Cubre el coste real de configurar regímenes/documentación por propiedad en el arranque | Fricción de entrada si es alto | Recomendado como fee único moderado, condonable para clientes de diseño en Nivel B |

### 14.2 Estructura recomendada

Fee base de plataforma por tramo de tamaño de portafolio + fee variable por habitación, con setup fee único:

| Tramo | Fee base mensual | Fee por habitación/mes | Setup fee (único) |
|---|---|---|---|
| Starter (hasta 50 habitaciones) | 249 € | 4 € | 500 € (condonable en pilotos de diseño) |
| Growth (51-150 habitaciones) | 449 € | 3,50 € | 900 € |
| Scale (151-300+ habitaciones) | A medida | ~3 € en volumen | A medida |

Esto sitúa a Resident OS claramente por debajo del gasto en el PMS principal del operador (Cap. 4: Guesty 200-500 €/mes de suelo, Lodgify 280 €+15 €/unidad) — coherente con su posicionamiento de complemento, no de sustituto. A validar con los primeros clientes de diseño en Nivel B; estas cifras son un punto de partida razonado, no un resultado de investigación de precios con clientes reales.

### 14.3 Unit economics — el marco, no el número

Sin datos reales de CAC ni de churn (inexistentes antes de Nivel B), cualquier cifra concreta sería inventada. Lo que sí puede fijarse ahora es el marco con el que evaluar los datos en cuanto existan:

$$LTV = \frac{ARPA \times M_b}{Churn_{mensual}}$$

donde $ARPA$ es el ingreso medio mensual por cuenta, $M_b$ el margen bruto (como fracción), y $Churn_{mensual}$ la tasa de cancelación mensual.

$$Payback_{CAC} = \frac{CAC}{ARPA \times M_b}$$

Referencia de mercado SaaS B2B sana: $LTV:CAC > 3$ y payback de CAC por debajo de 12-18 meses. Dado el ciclo de venta previsiblemente consultivo (Cap. 6 — ICP acotado, no self-serve), es razonable esperar un CAC más alto que el de un SaaS transaccional puro; esto solo es sostenible si el churn es bajo, lo que a su vez depende del coste de cambio operativo mencionado en el Capítulo 5 — otra razón por la que ese coste de cambio, y no la arquitectura, es el activo económico real a construir.

---

<a id="cap15"></a>
## Capítulo 15 — Plan de ejecución

### Nivel A — MVP para inversores

**Objetivo:** demo clicable para validación y ronda pre-seed / friends & family.

**Alcance ya acotado** (y correctamente más estrecho que el emulador completo de 7 módulos web / 4 pestañas móviles especificado en los prompts de prototipo — decisión de scoping acertada, coherente con el Capítulo 6): tres módulos web — Dashboard, Propiedades con ficha de residente embebida, Incidencias — más dos pantallas móviles: onboarding con check-in OCR simulado y reporte de incidencias. El framing "Hoy: capa de operaciones con IA / Mañana: Resident OS" cierra el hueco narrativo entre lo que se demuestra y la visión completa sin trabajo de desarrollo adicional.

**Arquitectura mínima:** frontend puro, datos mockeados/estado en memoria, sin backend real ni persistencia — es una demo, no un producto, y no debe tratarse como si lo fuera a efectos de riesgo (Cap. 17).

**Equipo:** 1 desarrollador full-stack (puede ser el propio fundador) + apoyo puntual de diseño para pulido visual si no se cubre internamente.

**Calendario:** semanas, no meses — gran parte del alcance ya está construida a la fecha de este informe.

**Riesgo:** bajo por diseño (sin datos reales, sin exposición legal) — precisamente la ventana correcta para resolver el posicionamiento del Capítulo 13.6 en los materiales de pitch antes de que haya inversores, operadores piloto o abogados de la otra parte leyéndolos.

### Nivel B — Piloto real operativo

**Objetivo:** uso real por un operador con datos reales.

**Funcionalidades necesarias:** backend real (Node/NestJS + PostgreSQL + RLS, Cap. 10-11), CRUD funcional en lugar de mockeado, PWA real, **un único** adaptador PMS real y no un stub — empezar por uno solo es una decisión deliberada, no una limitación: Avantio es el candidato más natural por sede y foco en España, aunque un adaptador directo a Airbnb es defendible por ubicuidad de canal si el operador piloto tiene más peso de reservas directas de esa plataforma. Flujo de OCR/IDP ya rediseñado conforme al Capítulo 13.1. Documentación legal completa (contrato con el operador, política de privacidad, DPIA). Backup de nivel de producción.

**Requisitos de seguridad y legales:** ver Capítulos 12 y 13 en detalle — el DPIA, el DPA con proveedores de IA y la revisión del posicionamiento del "modo de registro flexible" (13.6) deben cerrarse **antes** de firmar con el primer operador piloto, no después de que ya haya datos reales de residentes en el sistema.

**Soporte mínimo:** canal directo informal con el operador piloto; no se necesita infraestructura de soporte formal a este volumen.

**Condición de entrada:** el escenario de piloto se exploró y se aparcó en una fase anterior de este proyecto. Retomarlo depende de tener un operador de diseño concreto identificado — iniciar el desarrollo de backend real de forma especulativa, sin ese operador confirmado, sería repetir exactamente el error de "construir demasiado" señalado en el Capítulo 6, solo que ahora en infraestructura en lugar de en funcionalidades.

### Nivel C — Plataforma completa

**Objetivo:** SaaS comercial escalable.

**Alcance:** los 7 módulos web y 4 pestañas móviles del emulador completo ya especificado en los prompts de prototipo, incluyendo matching residente↔habitación y funcionalidades de IA avanzada — pero **solo** las que el piloto de Nivel B haya validado con datos reales (Cap. 8). Esto coincide con la priorización ya establecida en fases anteriores del proyecto: pipelines RAG, OCR vía proveedor real de terceros, traducción real, e integraciones PMS más allá de los stubs de interfaz canónica quedan pospuestos a después de la financiación — no por falta de ambición, sino porque construirlos antes de validar el núcleo es exactamente el riesgo que el Capítulo 6 pide evitar.

**Integraciones:** adaptadores adicionales (Guesty, Hostaway, Booking directo) más allá del primero validado en Nivel B.

**Roadmap de evolución:** expansión a Portugal e Italia (Cap. 6) solo tras consolidar el mercado español; APIs públicas y ecosistema de terceros como fase final, no como diferenciador de entrada.


---

<a id="cap16"></a>
## Capítulo 16 — Estimación económica

> Este capítulo distingue dos tipos de cifra. Las de **desarrollo** y **legal/compliance** son estimaciones razonadas a partir de tarifas de mercado en España para perfiles startup/contractor en 2026 — no cotizaciones reales, y deben validarse contra presupuestos concretos. Las de **IA** y **entornos/infraestructura** están calculadas a partir de las tarifas públicas vigentes de cada proveedor concreto ya en uso o evaluado en este proyecto (verificadas en la documentación oficial de Anthropic y en fuentes de mercado sobre Supabase, Railway, Sentry y GitHub Actions, julio de 2026), con el cálculo mostrado para que se pueda auditar y actualizar. Salvo que se indique lo contrario, los precios de suscripción de infraestructura se facturan en USD por el propio proveedor; se da el equivalente aproximado en EUR (~0,92 €/$) solo como referencia.

### 16.1 Stack de referencia

Las cifras de este capítulo asumen el stack ya adoptado en el proyecto: Node.js 22 LTS + TypeScript (Fastify) en un único contenedor Docker, Drizzle ORM, Supabase para Postgres + RLS + Auth + Storage, Claude Haiku 4.5 para triaje de incidencias y extracción documental, despliegue en Railway, errores en Sentry (nivel gratuito) y CI/CD en GitHub Actions. Es un stack deliberadamente barato de operar en las fases tempranas — eso se refleja en que las cifras de este capítulo salen más bajas que una estimación genérica de "infraestructura cloud gestionada".

### 16.2 Coste de IA — Claude API (Haiku 4.5)

Tarifa oficial vigente (platform.claude.com/docs, comprobada en julio de 2026): **Claude Haiku 4.5 — $1 / MTok de entrada, $5 / MTok de salida** (MTok = millón de tokens). Existen además tarifas reducidas por caché de prompt (lectura de caché al 10% del precio base) y por Batch API (50% de descuento), que no son relevantes aquí porque el triaje y la verificación documental son llamadas síncronas, no procesables en lote.

**Triaje de incidencias.** Anthropic publica un ejemplo de referencia directamente equivalente al caso de uso: procesar 10.000 tickets de soporte de ~3.700 tokens por conversación con Haiku 4.5 cuesta aproximadamente **$37 en total, es decir, ≈$0,0037 por incidencia**. Es la referencia más fiable disponible sin datos propios porque el problema es estructuralmente el mismo (clasificar + extraer campos de un texto corto).

**Verificación documental (extracción OCR vía Claude Vision).** Claude factura las imágenes por "tokens visuales": cada parche de 28×28 px cuenta como un token, con un límite de 1.568 tokens visuales en el nivel estándar (el aplicable a Haiku 4.5; el nivel de alta resolución es exclusivo de Claude 4.7 y modelos posteriores). Desglose de una verificación típica:

| Componente | Tokens aprox. | Coste |
|---|---|---|
| Foto del documento (~1000×1000 px, nivel estándar) | 1.296 | $0,0013 (cifra publicada por Anthropic: "$1,30 por cada mil imágenes de 1000×1000 px en Haiku 4.5") |
| Instrucciones + contexto de la llamada | ~300 | $0,0003 |
| Overhead de tool use (salida JSON estructurada, Haiku 4.5) | ~550 | $0,00055 |
| Campos extraídos (salida) | ~200 | $0,001 |
| **Total por verificación** | | **≈$0,003** |

**Lo que esto implica en volumen:** incluso siendo generosos con el volumen de un piloto (150 habitaciones, ~1 verificación y ~1 incidencia por habitación al mes), el gasto en IA "core" —los dos únicos casos de uso priorizados en el Capítulo 8— se queda en torno a **$1-2 al mes**. A escala de Nivel C (2.000-5.000 habitaciones), sigue sin superar **$10-30 al mes**. La IA no es la partida que decide el presupuesto de este producto en ninguna fase con el diseño actual — el Capítulo 16 original de este informe la sobrestimaba precisamente por no descomponerla así.

**La excepción que sí importa: verificación de identidad "real" en Nivel C.** El roadmap ya pospone a después de la financiación pasar de la extracción ligera vía Claude Vision a un proveedor de identidad dedicado con detección de vida y cribado antifraude — precisamente porque ese salto cambia el orden de magnitud del coste:

| Proveedor | Coste por verificación | Compromiso mínimo | Nota |
|---|---|---|---|
| Didit | ~$0,30 | Ninguno publicado; 500 verificaciones/mes gratis por función | Entrante 2026, agresivo en precio, sin trayectoria larga |
| Veriff | ~$0,80-1,39 | ~$49-209/mes | Fuerte en cumplimiento UE/RGPD, buena cobertura documental |
| Onfido (Entrust) | ~$1,35-3,00 | Contrato empresarial, sin publicar | Detección de fraude más madura, gasto mínimo anual alto |

A 2.000-5.000 verificaciones/mes en Nivel C, esto supone entre **$600 y $15.000/mes** según proveedor — de tres a cuatro órdenes de magnitud por encima del coste de la extracción ligera. Este es el verdadero "swing factor" del presupuesto de IA de Nivel C, no el LLM.

### 16.3 Coste de entornos e infraestructura

| Servicio | Uso en el proyecto | Nivel gratuito | Primer nivel de pago | Nota de coste real |
|---|---|---|---|---|
| **Supabase** | Postgres + RLS + Auth + Storage | $0 — 500 MB BD, 50k MAU, 1 GB storage; **se pausa a los 7 días de inactividad**, no vale para producción | Pro: $25/mes base (incluye $10/mes de crédito de cómputo, cubre una instancia Micro), 8 GB BD y 100 GB storage incluidos; overage de egress $0,09/GB, MAU adicional ~$0,00325/usuario | Factura real típica de una app pequeña en producción: **$35-75/mes**. Team ($599/mes) solo si un cliente exige SOC2/ISO27001/SSO contractualmente (Nivel C). Recuperación granular de backups: $100/mes por cada bloque de 7 días adicionales de retención — relevante para el "backup de nivel de producción" del Nivel B |
| **Railway** | Despliegue del contenedor único de la API (Fastify) | No hay plan gratuito permanente; prueba de $5 a los 30 días | Hobby $5/mes (incluye $5 de uso) para staging de bajo tráfico; Pro $20/mes/asiento (incluye $20 de crédito) | Un contenedor 1 vCPU/1 GB corriendo 24/7 consume ~$30/mes en cómputo real (≈$20/vCPU-mes + ≈$10/GB RAM-mes) — el mandato de "contenedor único" del propio encargo mantiene esta partida barata en Niveles A y B |
| **Sentry** | Trazado de errores | $0 — 5.000 errores/mes, 1 usuario, retención 30 días | Team $26/mes (anual) — 50.000 errores, usuarios ilimitados; overage ≈$0,0003-0,0004/error adicional | El nivel gratuito cubre razonablemente Nivel A y buena parte de Nivel B; Business ($80/mes) solo cuando el volumen de errores o la necesidad de retención a 90 días lo justifique (Nivel C) |
| **GitHub Actions** | CI/CD | 2.000 min/mes en repos privados + 500 MB de storage — de sobra para un equipo de 1-3 personas | Team $4/usuario/mes, 3.000 min/mes; overage $0,006/min (Linux, tarifa post-recorte de enero 2026) | Prácticamente $0 hasta que el equipo o la batería de tests crezca de forma notable |

### 16.4 Nivel A — MVP

| Escenario | Desarrollo | IA | Entornos (Supabase/Railway/Sentry/GH Actions) | Total fase |
|---|---|---|---|---|
| Conservador (build interno) | ~0 € (coste de oportunidad) | $0 (todo simulado, sin llamadas reales) | $0 (frontend estático; nada de esto se activa aún) | **~0-100 €** |
| Probable (apoyo puntual de pulido visual) | 2.000-4.000 € | $0 | $0-10/mes | **~2.000-4.100 €** |
| Agresivo (contractor full-stack 4-6 semanas) | 7.000-11.000 € | $0 | $0-10/mes | **~7.000-11.100 €** |

### 16.5 Nivel B — Piloto real (periodo estimado: 5-6 meses)

Desglose mensual de entornos + IA, antes del total del periodo:

| Escenario | Supabase | Railway | Sentry | GitHub Actions | IA | Total mensual |
|---|---|---|---|---|---|---|
| Conservador | $35/mes (Pro, staging en el mismo proyecto) | $30/mes (prod) + $5/mes (staging Hobby) | $0 (free) | $0 | ~$1/mes | **≈$71/mes** |
| Probable | $35/mes (prod) + $25/mes (staging, proyecto Pro separado) | $30/mes (prod) + $10/mes (staging) | $0 (free) | $0 | ~$1,50/mes | **≈$102/mes** |
| Agresivo | $45/mes (prod, más overage) + $25/mes (staging) | $30/mes (prod) + $15/mes (staging) | $26/mes (Team) | $10/mes | ~$2/mes | **≈$153/mes** |

| Escenario | Desarrollo (periodo) | Entornos + IA (periodo, 6 meses) | Legal/DPIA (único) | Total fase |
|---|---|---|---|---|
| Conservador | 45.000-60.000 € (1 backend contractor + fundador en frontend) | ≈$426 (**≈390 €**) | 3.000 € | **≈48.400-63.400 €** |
| Probable | 65.000-90.000 € (1 backend + 1 fullstack) | ≈$612 (**≈565 €**) | 5.000 € | **≈70.600-95.600 €** |
| Agresivo | 100.000-130.000 € (2 backend + 1 frontend + DevOps parcial) | ≈$918 (**≈845 €**) | 8.000 € | **≈108.850-138.850 €** |

La partida de entornos+IA sale sensiblemente más baja que en la primera versión de este capítulo (900-3.500 € estimados de forma genérica) — es la diferencia entre presupuestar "una instancia de Postgres gestionada" en abstracto y presupuestar Supabase Pro + Railway + Sentry free + Claude Haiku 4.5 en concreto, con el mandato de contenedor único del propio encargo jugando a favor del coste.

### 16.6 Nivel C — Plataforma completa (12-18 meses post-piloto)

| Partida | Escenario sin proveedor de identidad dedicado | Nota |
|---|---|---|
| Supabase | $150-400/mes (Pro con instancia de cómputo mayor) o $599/mes (Team, si un cliente exige SOC2/ISO27001/SSO) | El salto a Team es una decisión comercial (due diligence de un cliente grande), no técnica |
| Railway | $150-450/mes (réplicas/autoscaling) | Escala con tráfico e instancias, no con número de tenants directamente |
| Sentry | $80-350/mes (Business, según volumen de errores) | |
| GitHub Actions | $40-90/mes (Team, 6-8 usuarios + overage moderado) | |
| IA — triaje + extracción (Claude Haiku 4.5) | $10-30/mes | Confirma la lectura del 16.2: no es una partida relevante a esta escala |
| **Subtotal infraestructura + IA core** | **≈$430-1.320/mes → ≈4.900-15.000 €/año** | Sustituye la cifra combinada de la versión anterior de este capítulo (18.000-96.000 €/año), que sobrestimaba tanto infraestructura como IA al no anclarla a proveedores concretos |

| Partida | Escenario | Nota |
|---|---|---|
| Equipo (anual, fully-loaded) | 350.000-750.000 € (~5-8 FTE) | Sin cambios respecto a la estimación original — fuera del alcance de esta revisión (Cap. 16 original, razonada por tarifas de mercado, no por proveedor concreto) |
| Legal/compliance continuo | 18.000-48.000 €/año | Sin cambios — coste de servicios profesionales, no de tecnología |
| **Verificación de identidad dedicada (opcional, decisión de producto)** | **+$7.200-180.000/año** (Didit en el extremo barato, Onfido en el caro, a 2.000-5.000 verificaciones/mes) | Partida nueva, ausente de la versión anterior de este capítulo — es la que de verdad puede mover el presupuesto de IA/identidad de Nivel C, no el LLM |

**Total anual Nivel C, orientativo:** infraestructura+IA core (≈5.000-15.000 €) + equipo (350.000-750.000 €) + legal (18.000-48.000 €) + verificación de identidad dedicada si se activa (0-165.000 € aprox. según proveedor y volumen) → **≈373.000-978.000 €/año** según escenario y según si se activa un proveedor de identidad de terceros.

### 16.7 Lectura crítica

Dos correcciones respecto a la primera versión de este capítulo, ambas a favor de Carlos: (1) el hosting gestionado con el stack ya elegido (Supabase + Railway + Sentry free + GitHub Actions) es más barato de lo que una estimación genérica de "infraestructura cloud" sugiere, y (2) el gasto en IA de los dos casos de uso ya validados (triaje + extracción) es, literalmente, ruido de redondeo frente al resto del presupuesto en cualquier fase. La partida que sí merece vigilancia activa no es tecnológica: es la decisión de si y cuándo Nivel C incorpora un proveedor de verificación de identidad de terceros, porque ahí el coste por verificación pasa de fracciones de centavo a $0,30-3,00 y el compromiso mínimo mensual deja de ser trivial. Esa decisión debería tomarse con datos reales de fraude/rechazo del piloto de Nivel B, no de forma especulativa — y sigue en pie la advertencia de la versión anterior de este capítulo sobre el legal/compliance continuo como coste recurrente, no puntual (Cap. 13).

---

<a id="cap17"></a>
## Capítulo 17 — Análisis de riesgos

| Riesgo | Categoría | Probabilidad | Impacto | Mitigación |
|---|---|---|---|---|
| LAU Temporada bajo escrutinio activo (registro estatal, Cataluña endureciendo, sanciones) | Regulatorio | Alta | Alto | Motor de causa/justificante auditable ya previsto (Cap. 13.3); control de plausibilidad de encadenamiento de contratos |
| VUT en contracción en el mercado de entrada (Barcelona 2028, otros municipios siguiendo) | Regulatorio | Alta en Barcelona / Media fuera | Alto en cartera con exposición VUT en Cataluña | Flujo de migración de régimen como funcionalidad de producto (Cap. 13.4), no solo como riesgo pasivo |
| Posicionamiento "flujo discreto" mal ejecutado en materiales o producto | Legal / Reputacional | Media si no se corrige ya / Baja si se corrige | Muy alto (exposición de la empresa, no solo del operador; riesgo de de-risking por el procesador de pagos) | Reposicionamiento del lenguaje (Cap. 13.6) + control de plausibilidad en el motor de cumplimiento + revisión legal antes de cualquier material externo |
| Flujo de OCR/IDP incumple la nota de la AEPD de junio de 2025 | Legal / Protección de datos | Alta si se lanza sin rediseño | Alto (sanción directa, ya hay precedente de +5.000 € en el sector) | Rediseño "extraer y descartar" (Cap. 13.1), validado por DPO antes de Nivel B |
| Foso competitivo delgado — un PMS incumbente construye equivalente | Competitivo | Media | Medio-alto a largo plazo | Construir el moat real (datos + coste de cambio + vigencia regulatoria, Cap. 5), no depender de la arquitectura |
| ICP mal acotado, ciclo de venta lento | Comercial | Media | Medio | Disciplina de ICP (50-300 habitaciones, ya con PMS, exposición multi-régimen real — Cap. 6) |
| Infravaloración del coste de mantenimiento regulatorio continuo | Financiero | Media-alta | Medio | Presupuestar como partida recurrente desde Nivel C, no puntual (Cap. 16) |
| Fallos silenciosos en sincronización asíncrona con PMS externos | Técnico | Media | Medio | Observabilidad dedicada desde Nivel B (Cap. 10), no como mejora posterior |
| Fuga de datos entre tenants por fallo de política RLS | Técnico | Baja | Muy alto | Tests automatizados de aislamiento en cada PR (Cap. 11-12) |
| Dependencia de proveedores externos de IA/OCR para funciones core | Operativo | Baja-media | Medio | DPA firmado, evaluación de alternativas, ningún proveedor único como punto de fallo total |
| Clasificación de fianza en Código Civil impugnada (precedente de Madrid, jul. 2025) | Regulatorio | Media, con posible extensión a otras CCAA | Medio | Flag auditable con justificación, no booleano ciego (Cap. 13.5) |

---

<a id="cap18"></a>
## Capítulo 18 — Conclusiones y recomendación final

**¿Tiene sentido el proyecto?** Sí, como cuña vertical estrecha sobre un problema real y creciente (Cap. 2-3), no como plataforma horizontal ni como sustituto de PMS. La combinación motor multi-régimen declarativo + triaje de incidencias por IA + verificación documental cubre un hueco que ni los PMS de alquiler vacacional ni las suites enterprise de PBSA resuelven bien hoy (Cap. 4). Ese "sí" viene condicionado, no incondicional: depende de resolver el Capítulo 13.6 antes de escalar.

**¿Qué construir primero?** Los dos casos de IA con ROI defendible (triaje de incidencias + OCR ya rediseñado conforme a la nota de la AEPD, Cap. 8), el motor declarativo multi-régimen con flags auditables y no booleanos ciegos (Cap. 9, 13.3, 13.5), y un único adaptador PMS real en Nivel B — no cuatro a la vez.

**¿Qué no construir inicialmente?** Matching residente↔habitación, predicción de conflictos, chatbot/RAG de propósito general, internacionalización multi-país, base de datos por tenant, y más de un adaptador PMS antes de validar el primero (Cap. 6, 8, 11, 15). Todo esto coincide con lo ya despriorizado en fases previas del proyecto — la disciplina ya existía; este informe la confirma con argumentos, no la introduce de cero.

**¿Cuál es la mejor estrategia de entrada al mercado?** ICP acotado: operadores de 50-300 habitaciones en Madrid o Barcelona, que ya usan un PMS/channel manager, con exposición real (no hipotética) a más de un régimen legal simultáneo. Vendido vía piloto liderado por un operador de diseño concreto (Nivel B), no vía self-serve — el producto no es lo bastante simple de configurar para eso todavía, y probablemente no debería serlo dado lo que hay en juego en el Capítulo 13.

**¿Cuál es el principal riesgo?** No es técnico ni siquiera principalmente competitivo: es la combinación de un foso delgado (Cap. 5) con tres regímenes legales simultáneamente en tensión regulatoria activa (Cap. 13) y una decisión de posicionamiento — el "modelo híbrido" tal y como está descrito en `domain_context.md` — que, sin corregir, convierte un problema de producto en un problema legal y reputacional para la propia empresa, no solo para sus clientes.

**¿Cuál es la principal oportunidad?** Un hueco de mercado real, medible y en crecimiento (660 M€ invertidos en PBSA español solo en H1 2026, coliving en Madrid multiplicando su parque por cinco entre 2022 y 2024) que las herramientas existentes no cubren de forma nativa porque fueron construidas para una unidad de gestión distinta (el piso, no la habitación) y para un solo régimen legal a la vez. Ejecutado con la disciplina de scoping ya demostrada en fases previas de este proyecto y con el posicionamiento legal corregido antes de escalar, Resident OS tiene un camino razonable hacia un negocio real — no garantizado, pero razonable, que es, al fin y al cabo, el estándar que pedía este informe.

---

## Glosario de términos

*Orden alfabético. El número de capítulo indica dónde aparece el uso principal del término, no todas sus apariciones.*

- **AEPD** — Agencia Española de Protección de Datos. Autoridad de control española en materia de protección de datos personales. (Cap. 13)
- **AI Act** — Reglamento (UE) 2024/1689, marco europeo de regulación de la inteligencia artificial, con obligaciones que entran en vigor por fases. (Cap. 8, 13)
- **ARPA** — *Average Revenue Per Account*, ingreso medio mensual por cuenta/cliente. (Cap. 14)
- **BPMN** — *Business Process Model and Notation*, notación estándar para modelar procesos de negocio complejos; descartada deliberadamente en `domain_context.md` a favor de un motor de reglas más simple. (Cap. 7, 9)
- **CAC** — *Customer Acquisition Cost*, coste de adquisición de cliente. (Cap. 14)
- **Churn** — Tasa de cancelación de clientes en un periodo dado, habitualmente mensual. (Cap. 14)
- **CI/CD** — *Continuous Integration / Continuous Deployment*, automatización de pruebas y despliegue de código. (Cap. 10, 16)
- **Código Civil** (como régimen de alquiler) — En este informe, forma abreviada de referirse al arrendamiento de habitaciones regido por el Código Civil español en lugar de por la LAU; típico del alquiler compartido entre convivientes, no turístico. (Cap. 2, 7, 13)
- **DPA** — *Data Processing Agreement*, contrato de tratamiento de datos exigido por el RGPD entre responsable y encargado del tratamiento (p. ej., con un proveedor de IA). (Cap. 12, 13)
- **DPIA / EIPD** — *Data Protection Impact Assessment* / Evaluación de Impacto relativa a la Protección de Datos, análisis de riesgo obligatorio bajo RGPD para tratamientos de alto riesgo. (Cap. 13, 15)
- **DPO** — *Data Protection Officer*, Delegado de Protección de Datos. (Cap. 13)
- **eIDAS** — Reglamento europeo sobre identificación electrónica y servicios de confianza, incluida la firma electrónica. (Cap. 13)
- **FTE** — *Full-Time Equivalent*, equivalente a jornada completa; unidad para medir tamaño de equipo. (Cap. 15, 16)
- **ICP** — *Ideal Customer Profile*, perfil de cliente ideal: el segmento que la estrategia de producto y de venta debe priorizar. (Cap. 4, 6, 15, 18)
- **IDP** — En este informe, "extracción automatizada de documentos de identidad" (*Identity Document Processing*). No confundir con "Identity Provider" (proveedor de identidad para autenticación), otro uso común del mismo acrónimo que **no** se emplea en este documento. (Cap. 7, 8, 13, 16)
- **IP** — *Intellectual Property*, propiedad intelectual; usado en el Capítulo 5 para valorar si un componente técnico es defendible frente a copia (patentable, protegible como secreto comercial, etc.). No usado en este documento en su otro sentido habitual (dirección de red).
- **IVIMA / INCASÒL** — Agencias públicas de vivienda de Madrid y Cataluña respectivamente; entre otras funciones, custodian las fianzas de alquiler. (Cap. 7, 13)
- **JSON** — *JavaScript Object Notation*, formato de datos usado en el motor de configuración declarativa por propiedad (triggers/actions). (Cap. 7, 9)
- **LAU** — Ley de Arrendamientos Urbanos, ley española que regula los contratos de alquiler de vivienda.
- **LAU Temporada** — Modalidad de contrato bajo el art. 3.2 LAU para arrendamientos de temporada (no vivienda habitual), con menos protecciones que el alquiler ordinario y bajo escrutinio regulatorio activo en 2025-2026. (Cap. 2, 13)
- **LOPDGDD** — Ley Orgánica de Protección de Datos Personales y garantía de los derechos digitales; normativa española que desarrolla el RGPD. (Cap. 13)
- **LTV** — *Lifetime Value*, valor de vida del cliente. (Cap. 14)
- **MAU** — *Monthly Active Users*, usuarios activos mensuales; métrica de facturación habitual en servicios como Supabase. (Cap. 16)
- **Moat** — Foso competitivo: ventaja defendible frente a la competencia. (Cap. 5)
- **MTok** — Millón de tokens, unidad de facturación de las API de modelos de lenguaje. (Cap. 16)
- **MVP** — *Minimum Viable Product*, producto mínimo viable. (Cap. 6, 15)
- **OAuth2 / OIDC** — Protocolos estándar de autorización y autenticación. (Cap. 12)
- **OCR** — *Optical Character Recognition*, reconocimiento óptico de caracteres; extracción de texto a partir de una imagen, aplicado aquí a documentos de identidad. (Cap. 7, 8, 13)
- **OpEx** — *Operating Expenditure*, gasto operativo. (Cap. 1, 3, 5)
- **Payback (de CAC)** — Tiempo que tarda un cliente en generar ingresos suficientes para recuperar el coste de haberlo adquirido. (Cap. 14)
- **PBSA** — *Purpose-Built Student Accommodation*, alojamiento construido específicamente para estudiantes; segmento inmobiliario de residencias de estudiantes. (Cap. 2, 4)
- **PMS** — *Property Management System*, software de gestión de calendario, reservas y canales para alojamiento. (Cap. 4, 7, 9, 10)
- **PWA** — *Progressive Web App*, aplicación web con capacidades similares a una app nativa, instalable sin pasar por una tienda de aplicaciones. (Cap. 7, 10)
- **RBAC** — *Role-Based Access Control*, control de acceso basado en roles. (Cap. 12)
- **REIT** — *Real Estate Investment Trust*, vehículo de inversión inmobiliaria cotizado. (Cap. 2, 4)
- **RGPD** — Reglamento General de Protección de Datos (GDPR en inglés), normativa europea de protección de datos personales.
- **RLS** — *Row-Level Security*, seguridad a nivel de fila; mecanismo de PostgreSQL para aislar datos entre tenants dentro de una misma base de datos compartida. (Cap. 11, 12, 16)
- **SDK** — *Software Development Kit*. (Cap. 10)
- **SES.HOSPEDAJES** — Sistema del Ministerio del Interior para el registro obligatorio de viajeros en establecimientos de hospedaje, regulado por el RD 933/2021. (Cap. 2, 9, 13)
- **SOC2 / ISO 27001** — Estándares de certificación de seguridad de la información, habitualmente exigidos por clientes enterprise a sus proveedores SaaS. (Cap. 12, 16)
- **SSO / SAML** — *Single Sign-On* / *Security Assertion Markup Language*, mecanismos de autenticación centralizada típicos de clientes enterprise. (Cap. 16)
- **Tenant** — En arquitectura multi-tenant, cada cliente/organización aislado dentro de la misma plataforma compartida. (Cap. 9, 11)
- **Unit economics** — Análisis de la rentabilidad de una unidad de negocio individual, aquí por cliente/cuenta. (Cap. 14)
- **VFT** — Vivienda con Fines Turísticos; terminología equivalente o afín a VUT según la comunidad autónoma. (Cap. 13)
- **VUT** — Vivienda de Uso Turístico, régimen de alquiler turístico de corta estancia sujeto a licencia municipal/autonómica específica. (Cap. 2, 13)
- **Webhook** — Notificación HTTP automática que un sistema envía a otro cuando ocurre un evento (p. ej., una nueva reserva en un PMS). (Cap. 9, 10)

---

## Fuentes y referencias principales

*Investigación de mercado y regulatoria realizada en julio de 2026. Dado el ritmo de cambio normativo documentado en el Capítulo 13, revalidar antes de tomar decisiones de inversión.*

- Savills — Informe PBSA España, julio 2026 (vía cobertura de Brainsre y Andalucía Inmobiliaria)
- Merca2 — cobertura sobre la expansión y zona gris regulatoria del coliving en Madrid, junio 2026
- Gerah Real Estate — datos de mercado de coliving en Madrid, noviembre 2025
- JLL (vía CBInsights) — datos de flex living y ranking de operadores, octubre 2025
- Comparativas de PMS: PropertyManagementStories.com, blog de Avantio, Lodgify, Net2Rent
- Sindicat de Llogateres, Legatiq.ai, CadaHora — fraude de ley en alquiler de temporada, registro estatal desde julio 2025, normativa catalana 2024-2025
- Ajuntament de Barcelona; cobertura de la sentencia del Tribunal Constitucional de 13 de marzo de 2025 sobre extinción de licencias VUT
- Guías profesionales sobre RD 933/2021 y SES.HOSPEDAJES (mjmarti.com, layla.eco, y proveedores especializados como Chekin/BookCheckin)
- AEPD — nota oficial sobre solicitud y conservación de copias de DNI/pasaporte en hospedajes, 17 de junio de 2025
- Cobertura del paquete Digital Omnibus de la UE y su efecto en el calendario del AI Act, marzo-mayo de 2026
- Godiaasesores y cobertura jurídica especializada — sentencia del Juzgado Contencioso-Administrativo nº 9 de Madrid (225/2025) sobre fianza en alquiler de habitaciones a estudiantes, julio de 2025


