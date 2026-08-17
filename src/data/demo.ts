import type { AuditEvent, ComplianceDecision, Incident, IncidentEvent, Property, Provider, Reservation, Resident, Room, Tenant, VerificationSession } from '../domain/types';

export const tenant: Tenant = { id: '00000000-0000-4000-8000-000000000001', code: 'TEN-001', name: 'Colivia Madrid' };

export const properties: Property[] = [
  { id: '10000000-0000-4000-8000-000000000101', code: 'PROP-101', tenantId: tenant.id, name: 'Colivia Centro', address: 'C/ Fuencarral 88, Madrid', regime: 'Habitación', aiMode: 'Copiloto' },
  { id: '10000000-0000-4000-8000-000000000102', code: 'PROP-102', tenantId: tenant.id, name: 'Argüelles 14', address: 'C/ Tutor 14, Madrid', regime: 'LAU Temporada', aiMode: 'Copiloto' },
  { id: '10000000-0000-4000-8000-000000000103', code: 'PROP-103', tenantId: tenant.id, name: 'Retiro Suites', address: 'C/ Narváez 52, Madrid', regime: 'VUT', aiMode: 'Autopiloto' },
];

export const rooms: Room[] = [
  { id: '20000000-0000-4000-8000-000000000101', code: 'ROOM-101-1A', propertyId: properties[0].id, label: '1A', status: 'occupied' },
  { id: '20000000-0000-4000-8000-000000000102', code: 'ROOM-101-2B', propertyId: properties[0].id, label: '2B', status: 'occupied' },
  { id: '20000000-0000-4000-8000-000000000103', code: 'ROOM-101-3A', propertyId: properties[0].id, label: '3A', status: 'occupied' },
  { id: '20000000-0000-4000-8000-000000000104', code: 'ROOM-101-3B', propertyId: properties[0].id, label: '3B', status: 'occupied' },
  { id: '20000000-0000-4000-8000-000000000105', code: 'ROOM-101-4A', propertyId: properties[0].id, label: '4A', status: 'available' },
  ...Array.from({ length: 5 }, (_, index): Room => ({ id: `20000000-0000-4000-8000-00000000020${index + 1}`, code: `ROOM-102-${index + 1}`, propertyId: properties[1].id, label: `${index + 1}`, status: 'occupied' })),
  ...Array.from({ length: 5 }, (_, index): Room => ({ id: `20000000-0000-4000-8000-00000000030${index + 1}`, code: `ROOM-103-${index + 1}`, propertyId: properties[2].id, label: `${index + 1}`, status: index < 3 ? 'occupied' : 'available' })),
];

export const residents: Resident[] = [
  { id: '30000000-0000-4000-8000-000000004401', code: 'RES-4401', firstName: 'Lucía', roomId: rooms[1].id, propertyId: properties[0].id, origin: 'Airbnb', documentStatus: 'Pendiente', contractStatus: 'Firmado', depositStatus: 'Depositada' },
  { id: '30000000-0000-4000-8000-000000004402', code: 'RES-4402', firstName: 'Juan', roomId: rooms[0].id, propertyId: properties[0].id, origin: 'Directa', documentStatus: 'Pendiente', contractStatus: 'Firmado', depositStatus: 'Pendiente' },
  { id: '30000000-0000-4000-8000-000000004403', code: 'RES-4403', firstName: 'Marta', roomId: rooms[7].id, propertyId: properties[1].id, origin: 'Booking', documentStatus: 'Verificada', contractStatus: 'Firmado', depositStatus: 'Depositada' },
  { id: '30000000-0000-4000-8000-000000004404', code: 'RES-4404', firstName: 'Amir', roomId: rooms[10].id, propertyId: properties[2].id, origin: 'Airbnb', documentStatus: 'Verificada', contractStatus: 'Pendiente', depositStatus: 'Depositada' },
];

export const reservations: Reservation[] = [
  { id: '40000000-0000-4000-8000-000000000001', code: 'RESV-1001', propertyId: properties[0].id, roomId: rooms[1].id, residentIds: [residents[0].id], startsAt: '2026-08-18', endsAt: '2026-11-30', status: 'confirmed' },
];

export const complianceDecisions: ComplianceDecision[] = [
  { id: '50000000-0000-4000-8000-000000000101', propertyId: properties[0].id, type: 'SES_HOSPEDAJES', status: 'not_applicable', validFrom: '2026-08-01', rationale: 'Actividad residencial documentada; revisión de aplicabilidad registrada.', decidedBy: 'Elena Martín', decidedAt: '2026-08-01T09:30:00+02:00', source: 'Revisión legal interna' },
  { id: '50000000-0000-4000-8000-000000000102', propertyId: properties[1].id, type: 'SES_HOSPEDAJES', status: 'pending_review', validFrom: '2026-08-01', rationale: 'Causa temporal y justificante requeridos antes de activar la estancia.', decidedBy: 'Elena Martín', decidedAt: '2026-08-01T09:45:00+02:00', source: 'Revisión operativa' },
  { id: '50000000-0000-4000-8000-000000000103', propertyId: properties[2].id, type: 'SES_HOSPEDAJES', status: 'required', validFrom: '2026-08-01', rationale: 'Actividad de hospedaje; comunicación y retención auditadas.', decidedBy: 'Elena Martín', decidedAt: '2026-08-01T10:00:00+02:00', source: 'Revisión legal interna' },
];

export const providers: Provider[] = [
  { id: 'provider-fontaneria-garcia', code: 'PRV-101', name: 'Fontanería García', category: 'Fontanería', phone: '+34 910 001 101' },
  { id: 'provider-electricidad-norte', code: 'PRV-102', name: 'Electricidad Norte', category: 'Electricidad', phone: '+34 910 001 102' },
  { id: 'provider-mantenimiento-centro', code: 'PRV-103', name: 'Mantenimiento Centro', category: 'Mantenimiento', phone: '+34 910 001 103' },
];

export const initialVerificationSessions: VerificationSession[] = [
  { id: '70000000-0000-4000-8000-000000004401', residentId: residents[0].id, status: 'pending', extractedFields: [] },
];

export const initialIncidents: Incident[] = [
  { id: '60000000-0000-4000-8000-000000000301', code: 'INC-301', propertyId: properties[0].id, residentId: residents[0].id, title: 'Agua caliente intermitente', description: 'La ducha pierde temperatura después de unos minutos.', status: 'Nueva', triageStatus: 'classified', triage: { category: 'Fontanería', urgency: 'Alta', confidence: 0.91, reason: 'Posible fallo de caldera; afecta a un servicio esencial.', suggestedProviderId: providers[0].id, slaHours: 2, requiresHumanReview: false }, commonArea: false, attachmentIds: [], source: 'Residente', createdAt: '17 ago · 09:42' },
  { id: '60000000-0000-4000-8000-000000000302', code: 'INC-302', propertyId: properties[1].id, title: 'Luz del rellano', description: 'La luminaria de la segunda planta no enciende.', status: 'En curso', triageStatus: 'confirmed', triage: { category: 'Electricidad', urgency: 'Media', confidence: 0.89, reason: 'Zona común; puede impactar a varios residentes.', suggestedProviderId: providers[1].id, slaHours: 4, requiresHumanReview: false }, assignedProviderId: providers[1].id, commonArea: true, attachmentIds: [], source: 'Residente', createdAt: '16 ago · 18:10' },
  { id: '60000000-0000-4000-8000-000000000298', code: 'INC-298', propertyId: properties[2].id, title: 'Mando de acceso', description: 'El mando se resincronizó en recepción.', status: 'Resuelta', triageStatus: 'confirmed', triage: { category: 'Accesos', urgency: 'Baja', confidence: 0.96, reason: 'Incidencia cerrada tras comprobar el acceso.', suggestedProviderId: providers[2].id, slaHours: 24, requiresHumanReview: false }, assignedProviderId: providers[2].id, commonArea: false, attachmentIds: [], source: 'Operador', createdAt: '15 ago · 11:05' },
];

export const initialIncidentEvents: IncidentEvent[] = [
  { id: 'IE-301-1', incidentId: initialIncidents[0].id, type: 'created', at: '09:42:00' },
  { id: 'IE-301-2', incidentId: initialIncidents[0].id, type: 'triaged', at: '09:42:08', metadata: { confidence: 0.91, category: 'Fontanería' } },
  { id: 'IE-302-1', incidentId: initialIncidents[1].id, type: 'created', at: '18:10:00' },
  { id: 'IE-302-2', incidentId: initialIncidents[1].id, type: 'triaged', at: '18:10:08', metadata: { confidence: 0.89, category: 'Electricidad' } },
  { id: 'IE-302-3', incidentId: initialIncidents[1].id, type: 'assigned', at: '18:11:00', metadata: { providerId: providers[1].id } },
  { id: 'IE-302-4', incidentId: initialIncidents[1].id, type: 'status_changed', at: '18:11:02', metadata: { status: 'En curso' } },
  { id: 'IE-298-1', incidentId: initialIncidents[2].id, type: 'created', at: '11:05:00' },
  { id: 'IE-298-2', incidentId: initialIncidents[2].id, type: 'triaged', at: '11:05:08', metadata: { confidence: 0.96, category: 'Accesos' } },
  { id: 'IE-298-3', incidentId: initialIncidents[2].id, type: 'assigned', at: '11:06:00', metadata: { providerId: providers[2].id } },
  { id: 'IE-298-4', incidentId: initialIncidents[2].id, type: 'status_changed', at: '11:10:00', metadata: { status: 'Resuelta' } },
];

export const initialEvents: AuditEvent[] = [
  { id: 'EV-01', type: 'OK', message: 'Sincronización de reservas completada', at: '09:37:12' },
  { id: 'EV-02', type: 'WARN', message: 'INC-301 clasificada; confirmación del host pendiente', at: '09:42:08' },
  { id: 'EV-03', type: 'INFO', message: 'Decisión SES registrada para PROP-101', at: '09:44:31' },
];
