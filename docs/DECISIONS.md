# Decisiones de producto y arquitectura

Este documento transforma las cinco fuentes de `docs/source/` en decisiones ejecutables para el
primer incremento del repositorio.

## Alcance actual: Nivel A

- Demo clicable con datos simulados y estado en memoria.
- Tres módulos de operador: Dashboard, Propiedades con residentes e Incidencias.
- Experiencia móvil de onboarding y reporte de incidencias.
- Vista de host limitada al núcleo de priorización operativa.
- Sin backend, autenticación, datos reales, OCR real ni persistencia.

La especificación v9 completa se conserva como visión de Nivel C, pero el informe de viabilidad
acota expresamente el MVP para evitar construir una plataforma comercial antes de validar un
operador de diseño.

## Decisiones vigentes

1. **Una aplicación React + TypeScript con shells por rol.** Comparte estado y componentes; no se
   mantienen tres aplicaciones separadas.
2. **Supabase será el backend de Nivel B.** Postgres, RLS, Auth, Storage, Realtime y pgvector
   mantienen portabilidad y seguridad por fila. No se añade todavía porque Nivel A no usa datos
   reales.
3. **Multi-tenant compartido con RLS en Nivel B.** Cada tabla deberá llevar `tenant_id` y cada
   política tendrá pruebas de aislamiento en CI.
4. **PWA antes que apps nativas.** Reduce la fricción para residentes y evita dos codebases. Las
   capacidades nativas se reevaluarán únicamente si una cerradura exige Bluetooth de bajo nivel.
5. **Integraciones PMS mediante modelo canónico.** El primer piloto implementará un solo adaptador,
   previsiblemente Avantio o el canal dominante del operador de diseño.
6. **IA inmediata: clasificación de incidencias.** OCR/IDP solo tras revisión legal. RAG general,
   matching y predicción de conflictos permanecen fuera del MVP.
7. **OCR efímero.** Nunca se persistirá una imagen de DNI/NIE/pasaporte. La UI dice con claridad que
   se extraen los campos mínimos y se descarta la imagen.
8. **Cumplimiento auditable.** Los flags como SES.HOSPEDAJES no son simples booleanos: guardarán
   vigencia, justificación y autor de la decisión, tanto si se envía como si no.
9. **Lenguaje neutral y verificable.** No se presenta el producto como mecanismo para evitar
   obligaciones o trazabilidad. La realidad de la actividad prevalece sobre la etiqueta.
10. **Puertos locales.** Frontend 5173/4173; quedan libres 3000, 8080 y 8090.
11. **Identidad interna y códigos humanos separados.** Las entidades usan UUID como clave y exponen
    códigos (`PROP-101`, `INC-301`, etc.) únicamente como referencias legibles.
12. **Triaje con confirmación humana.** El resultado incluye categoría, urgencia, confianza,
    justificación, proveedor sugerido y SLA. En Nivel A un servicio asíncrono simulado hace visible
    el contrato futuro; el host confirma la asignación y toda transición queda en el audit trail.
13. **Smart Inbox fuera del Nivel A.** No se muestran incidencias atribuidas a un inbox inexistente.
    Su estructura mínima se evaluará únicamente si un operador de diseño valida ese dolor.

El modelo canónico y sus invariantes se detallan en
[`docs/adr/0001-modelo-canonico.md`](adr/0001-modelo-canonico.md).

## Puerta de entrada a Nivel B

No se inicia backend real hasta identificar un operador de diseño. Antes de usar datos reales se
requieren: revisión DPO/legal del flujo documental, DPIA, DPA con proveedores, pentest, backups y
pruebas automatizadas de aislamiento RLS.
