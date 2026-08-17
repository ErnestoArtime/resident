# ADR 0001: modelo canónico previo a Supabase

- Estado: aceptado
- Fecha: 2026-08-17

## Contexto

La demo inicial usaba referencias humanas como claves y agregaba habitación, ocupación y decisión
de cumplimiento dentro de otras entidades. Persistir ese modelo en Supabase obligaría a una
migración temprana y dificultaría RLS, reservas con varios residentes y auditoría legal.

## Decisión

El contrato de dominio de Nivel A fija `Tenant`, `Membership`, `Property`, `Room`, `Resident`,
`Reservation`, `Contract`, `ComplianceDecision`, `VerificationSession`, `Incident`,
`IncidentEvent`, `Provider` y `AuditEvent`.

- `id` es la identidad interna UUID; `code` es una referencia humana mutable y única por tenant.
- `Room` es una entidad. La ocupación se deriva del estado de las habitaciones.
- `Reservation` conecta propiedad, habitación y uno o varios residentes.
- `ComplianceDecision` guarda estado, vigencia, justificación, autor, fecha y fuente. SES no es un
  booleano.
- `Incident` separa su estado operativo del estado de triaje. El resultado de triaje contiene la
  recomendación, pero la asignación solo existe después de confirmación humana.
- Las futuras tablas multi-tenant incorporarán `tenant_id`, claves foráneas e índices acordes a sus
  consultas; RLS y sus tests se introducirán juntos en Nivel B.

## Consecuencias

La UI calcula ocupación desde `Room`, enseña códigos legibles y conserva UUID en callbacks. Los
mocks expresan el mismo contrato que deberá devolver la futura Edge Function. Aumenta algo la
verbosidad del fixture, pero reduce cambios de esquema al introducir persistencia.
