export type View = 'launcher' | 'operator' | 'host' | 'resident';
export type OperatorModule = 'dashboard' | 'properties' | 'incidents';
export type IncidentStatus = 'Nueva' | 'En curso' | 'Resuelta';
export type IncidentUrgency = 'Alta' | 'Media' | 'Baja';
export type TriageStatus = 'pending' | 'classified' | 'confirmed' | 'failed';
export type Regime = 'Habitación' | 'LAU Temporada' | 'VUT';
export type ComplianceStatus = 'required' | 'not_applicable' | 'pending_review';

export interface Tenant {
  id: string;
  code: string;
  name: string;
}

export interface Membership {
  id: string;
  tenantId: string;
  userId: string;
  role: 'owner' | 'admin' | 'operator' | 'host' | 'auditor' | 'resident';
}

export interface Property {
  id: string;
  code: string;
  tenantId: string;
  name: string;
  address: string;
  regime: Regime;
  aiMode: 'Copiloto' | 'Autopiloto';
}

export interface Room {
  id: string;
  code: string;
  propertyId: string;
  label: string;
  status: 'occupied' | 'available' | 'maintenance';
}

export interface Resident {
  id: string;
  code: string;
  firstName: string;
  propertyId: string;
  roomId: string;
  origin: 'Airbnb' | 'Booking' | 'Directa';
  documentStatus: 'Verificada' | 'Pendiente';
  contractStatus: 'Firmado' | 'Pendiente';
  depositStatus: 'Depositada' | 'Pendiente';
}

export interface Reservation {
  id: string;
  code: string;
  propertyId: string;
  roomId: string;
  residentIds: string[];
  startsAt: string;
  endsAt: string;
  status: 'confirmed' | 'checked_in' | 'completed' | 'cancelled';
}

export interface Contract {
  id: string;
  reservationId: string;
  status: 'pending' | 'signed' | 'expired';
}

export interface ComplianceDecision {
  id: string;
  propertyId: string;
  type: 'SES_HOSPEDAJES';
  status: ComplianceStatus;
  validFrom: string;
  validUntil?: string;
  rationale: string;
  decidedBy: string;
  decidedAt: string;
  source: string;
}

export interface VerificationSession {
  id: string;
  residentId: string;
  status: 'pending' | 'processing' | 'verified' | 'review_required';
  extractedFields: string[];
  documentDiscardedAt?: string;
}

export interface IncidentAttachment {
  id: string;
  incidentId: string;
  type: 'image';
  storageKey?: string;
  mimeType: string;
  createdAt: string;
}

export interface Provider {
  id: string;
  code: string;
  name: string;
  category: string;
  phone: string;
}

export interface TriageResult {
  category: string;
  urgency: IncidentUrgency;
  confidence: number;
  reason: string;
  suggestedProviderId: string;
  slaHours: number;
  requiresHumanReview: boolean;
}

export interface Incident {
  id: string;
  code: string;
  propertyId: string;
  residentId?: string;
  title: string;
  description: string;
  status: IncidentStatus;
  triageStatus: TriageStatus;
  triage?: TriageResult;
  assignedProviderId?: string;
  commonArea: boolean;
  attachmentIds: string[];
  source: 'Residente' | 'Operador';
  createdAt: string;
}

export interface IncidentEvent {
  id: string;
  incidentId: string;
  type: 'created' | 'triaged' | 'triage_failed' | 'assigned' | 'status_changed';
  at: string;
  metadata?: Record<string, string | number | boolean>;
}

export interface AuditEvent {
  id: string;
  type: 'OK' | 'WARN' | 'INFO';
  message: string;
  at: string;
}

export type NewIncidentAttachment = Pick<IncidentAttachment, 'type' | 'mimeType'>;
export type NewIncidentInput = Pick<Incident, 'propertyId' | 'residentId' | 'title' | 'description' | 'commonArea' | 'source'> & { attachment?: NewIncidentAttachment };
