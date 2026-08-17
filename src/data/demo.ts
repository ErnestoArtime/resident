import type { AuditEvent, Incident, Property, Resident } from '../domain/types';

export const residents: Resident[] = [
  { id: 'HUE-4401', firstName: 'Lucía', room: '2B', propertyId: 'PROP-101', origin: 'Airbnb', documentStatus: 'Verificada', contractStatus: 'Firmado', depositStatus: 'Depositada' },
  { id: 'HUE-4402', firstName: 'Juan', room: '1A', propertyId: 'PROP-101', origin: 'Directa', documentStatus: 'Pendiente', contractStatus: 'Firmado', depositStatus: 'Pendiente' },
  { id: 'HUE-4403', firstName: 'Marta', room: '3C', propertyId: 'PROP-102', origin: 'Booking', documentStatus: 'Verificada', contractStatus: 'Firmado', depositStatus: 'Depositada' },
  { id: 'HUE-4404', firstName: 'Amir', room: '1B', propertyId: 'PROP-103', origin: 'Airbnb', documentStatus: 'Verificada', contractStatus: 'Pendiente', depositStatus: 'Depositada' },
];

export const properties: Property[] = [
  { id: 'PROP-101', name: 'Colivia Centro', address: 'C/ Fuencarral 88, Madrid', occupancy: { occupied: 4, total: 5 }, regime: 'Habitación', sesEnabled: false, sesReason: 'Actividad residencial documentada; revisión de aplicabilidad registrada.', aiMode: 'Copiloto', residentIds: ['HUE-4401', 'HUE-4402'] },
  { id: 'PROP-102', name: 'Argüelles 14', address: 'C/ Tutor 14, Madrid', occupancy: { occupied: 5, total: 5 }, regime: 'LAU Temporada', sesEnabled: false, sesReason: 'Causa temporal y justificante requeridos antes de activar la estancia.', aiMode: 'Copiloto', residentIds: ['HUE-4403'] },
  { id: 'PROP-103', name: 'Retiro Suites', address: 'C/ Narváez 52, Madrid', occupancy: { occupied: 3, total: 5 }, regime: 'VUT', sesEnabled: true, sesReason: 'Actividad de hospedaje; comunicación y retención auditadas.', aiMode: 'Autopiloto', residentIds: ['HUE-4404'] },
];

export const initialIncidents: Incident[] = [
  { id: 'INC-301', propertyId: 'PROP-101', title: 'Agua caliente intermitente', description: 'La ducha pierde temperatura después de unos minutos.', category: 'Fontanería', urgency: 'Alta', status: 'Nueva', commonArea: false, source: 'Smart Inbox', createdAt: '17 ago · 09:42', aiSummary: 'Posible fallo de caldera. Requiere revisión humana antes de asignar.' },
  { id: 'INC-302', propertyId: 'PROP-102', title: 'Luz del rellano', description: 'La luminaria de la segunda planta no enciende.', category: 'Electricidad', urgency: 'Media', status: 'En curso', commonArea: true, source: 'Residente', createdAt: '16 ago · 18:10', aiSummary: 'Zona común. Prioridad media y aviso comunitario recomendado.' },
  { id: 'INC-298', propertyId: 'PROP-103', title: 'Mando de acceso', description: 'El mando se resincronizó en recepción.', category: 'Accesos', urgency: 'Baja', status: 'Resuelta', commonArea: false, source: 'Operador', createdAt: '15 ago · 11:05', aiSummary: 'Incidencia cerrada tras comprobar el acceso.' },
];

export const initialEvents: AuditEvent[] = [
  { id: 'EV-01', type: 'OK', message: 'Sincronización de reservas completada', at: '09:37:12' },
  { id: 'EV-02', type: 'WARN', message: 'INC-301 requiere validación del host', at: '09:42:08' },
  { id: 'EV-03', type: 'INFO', message: 'Decisión SES registrada para PROP-101', at: '09:44:31' },
];
