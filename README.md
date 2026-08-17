# Resident OS

Demo Nivel A de Resident OS: una capa de operaciones para operadores de coliving, student housing
y alquiler flexible en España.

## Qué incluye

- Lanzador para vistas de operador, host y residente.
- Dashboard auditable con datos simulados.
- Portafolio de propiedades con residentes y decisiones de cumplimiento.
- Flujo de incidencias compartido entre las tres vistas.
- Onboarding móvil con el patrón documental «extraer y descartar».
- Documentación fuente en [`docs/source`](docs/source) y decisiones en
  [`docs/DECISIONS.md`](docs/DECISIONS.md).

## Desarrollo local

```bash
npm install
npm run dev
```

La aplicación usa el puerto `5173`. La previsualización de producción usa `4173`; no se utilizan
los puertos reservados `3000`, `8080` ni `8090`.

## Verificación

```bash
npm test
npm run lint
npm run build
```

## Límites deliberados

Este incremento trabaja únicamente con datos ficticios en memoria. No debe usarse con información
real de residentes. Supabase, autenticación, RLS, OCR real e integraciones PMS pertenecen a Nivel B
y están condicionados a un operador de diseño y a la revisión legal previa descrita en
[`docs/DECISIONS.md`](docs/DECISIONS.md).
