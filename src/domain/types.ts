export type View = 'launcher' | 'operator' | 'host' | 'resident';
export type OperatorModule = 'dashboard' | 'properties' | 'incidents';
export type IncidentStatus = 'Nueva' | 'En curso' | 'Resuelta';
export type IncidentUrgency = 'Alta' | 'Media' | 'Baja';
export type Regime = 'Habitación' | 'LAU Temporada' | 'VUT';

export interface Property {
  id: string;
  name: string;
  address: string;
  occupancy: { occupied: number; total: number };
  regime: Regime;
  sesEnabled: boolean;
  sesReason: string;
  aiMode: 'Copiloto' | 'Autopiloto';
  residentIds: string[];
}

export interface Resident {
  id: string;
  firstName: string;
  room: string;
  propertyId: string;
  origin: 'Airbnb' | 'Booking' | 'Directa';
  documentStatus: 'Verificada' | 'Pendiente';
  contractStatus: 'Firmado' | 'Pendiente';
  depositStatus: 'Depositada' | 'Pendiente';
}

export interface Incident {
  id: string;
  propertyId: string;
  title: string;
  description: string;
  category: string;
  urgency: IncidentUrgency;
  status: IncidentStatus;
  commonArea: boolean;
  source: 'Residente' | 'Operador' | 'Smart Inbox';
  createdAt: string;
  aiSummary: string;
}

export interface AuditEvent {
  id: string;
  type: 'OK' | 'WARN' | 'INFO';
  message: string;
  at: string;
}
