import { useCallback, useEffect, useRef, useState } from 'react';
import { HostApp } from './components/HostApp';
import { Launcher } from './components/Launcher';
import { OperatorApp } from './components/OperatorApp';
import { ResidentApp } from './components/ResidentApp';
import { TopBar } from './components/TopBar';
import { complianceDecisions, initialEvents, initialIncidentEvents, initialIncidents, initialVerificationSessions, properties, providers, residents, rooms } from './data/demo';
import type { AuditEvent, Incident, IncidentAttachment, IncidentEvent, IncidentStatus, NewIncidentInput, View, VerificationSession } from './domain/types';
import { mockTriageService } from './services/mockTriageService';

const now = () => new Intl.DateTimeFormat('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date());

export function App() {
  const [view, setView] = useState<View>('launcher');
  const [incidents, setIncidents] = useState<Incident[]>(initialIncidents);
  const [events, setEvents] = useState<AuditEvent[]>(initialEvents);
  const [incidentEvents, setIncidentEvents] = useState<IncidentEvent[]>(initialIncidentEvents);
  const [attachments, setAttachments] = useState<IncidentAttachment[]>([]);
  const [residentRecords, setResidentRecords] = useState(residents);
  const [verificationSessions, setVerificationSessions] = useState<VerificationSession[]>(initialVerificationSessions);
  const nextIncidentNumber = useRef(Math.max(...initialIncidents.map((incident) => Number(incident.code.split('-')[1]))) + 1);
  const nextAuditSequence = useRef(initialEvents.length + 1);
  const nextDomainSequence = useRef(initialIncidentEvents.length + 1);
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [view]);
  const log = useCallback((type: AuditEvent['type'], message: string) => {
    setEvents((current) => [...current, { id: `EV-${Date.now()}-${nextAuditSequence.current++}`, type, message, at: now() }]);
  }, []);
  const recordIncidentEvent = useCallback((incidentId: string, type: IncidentEvent['type'], metadata?: IncidentEvent['metadata']) => {
    setIncidentEvents((current) => [...current, { id: `IE-${Date.now()}-${nextDomainSequence.current++}`, incidentId, type, at: now(), metadata }]);
  }, []);
  const startVerification = () => {
    const resident = residentRecords[0];
    const session = verificationSessions.find((item) => item.residentId === resident.id);
    if (!session || session.status === 'processing' || session.status === 'verified') return;
    setVerificationSessions((current) => current.map((session) => session.residentId === resident.id ? { ...session, status: 'processing' } : session));
    log('INFO', `${resident.code} inicia verificación documental`);
    window.setTimeout(() => {
      setVerificationSessions((current) => current.map((session) => session.residentId === resident.id ? { ...session, status: 'verified', extractedFields: ['nombre', 'documento', 'fecha_nacimiento'], documentDiscardedAt: now() } : session));
      setResidentRecords((current) => current.map((item) => item.id === resident.id ? { ...item, documentStatus: 'Verificada' } : item));
      log('OK', `${resident.code} verificación completada · imagen descartada`);
    }, 650);
  };
  const updateIncidentStatus = (id: string, status: IncidentStatus) => {
    setIncidents((current) => current.map((incident) => incident.id === id ? { ...incident, status } : incident));
    const code = incidents.find((incident) => incident.id === id)?.code ?? id;
    recordIncidentEvent(id, 'status_changed', { status });
    log('OK', `${code} cambia a “${status}”`);
  };
  const confirmTriage = (id: string) => {
    setIncidents((current) => current.map((incident) => incident.id === id && incident.triage
      ? { ...incident, triageStatus: 'confirmed', assignedProviderId: incident.triage.suggestedProviderId, status: 'En curso' }
      : incident));
    recordIncidentEvent(id, 'assigned', { providerId: incidents.find((item) => item.id === id)?.triage?.suggestedProviderId ?? '' });
    recordIncidentEvent(id, 'status_changed', { status: 'En curso' });
    const incident = incidents.find((item) => item.id === id);
    const provider = providers.find((item) => item.id === incident?.triage?.suggestedProviderId);
    log('OK', `${incident?.code ?? id}: ${provider?.name ?? 'proveedor'} asignado y SLA activado`);
  };
  const correctTriage = (id: string) => {
    const incident = incidents.find((item) => item.id === id);
    if (!incident?.triage) return;
    const correctedTriage = { ...incident.triage, category: 'Mantenimiento', urgency: 'Media' as const, confidence: 1, reason: 'Recomendación corregida por el host; requiere mantenimiento general.', suggestedProviderId: 'provider-mantenimiento-centro', slaHours: 8, requiresHumanReview: false };
    setIncidents((current) => current.map((item) => item.id === id ? { ...item, triage: correctedTriage, triageStatus: 'classified' } : item));
    recordIncidentEvent(id, 'triaged', { category: correctedTriage.category, confidence: correctedTriage.confidence, corrected: true });
    log('INFO', `${incident.code}: recomendación corregida por el host`);
  };
  const createIncident = (input: NewIncidentInput) => {
    const id = globalThis.crypto?.randomUUID?.() ?? `incident-${Date.now()}`;
    const code = `INC-${nextIncidentNumber.current++}`;
    const attachmentId = input.attachment ? (globalThis.crypto?.randomUUID?.() ?? `attachment-${Date.now()}`) : undefined;
    const incident: Incident = { propertyId: input.propertyId, residentId: input.residentId, title: input.title, description: input.description, commonArea: input.commonArea, source: input.source, attachmentIds: attachmentId ? [attachmentId] : [], id, code, status: 'Nueva', triageStatus: 'pending', createdAt: 'ahora' };
    if (input.attachment && attachmentId) setAttachments((current) => [...current, { id: attachmentId, incidentId: id, type: input.attachment!.type, mimeType: input.attachment!.mimeType, createdAt: 'ahora' }]);
    setIncidents((current) => [incident, ...current]);
    recordIncidentEvent(id, 'created', { attachmentCount: incident.attachmentIds.length });
    log('WARN', `${code} recibido; iniciando triaje asistido`);

    void mockTriageService(input.description, input.commonArea)
      .then((triage) => {
        setIncidents((current) => current.map((item) => item.id === id ? { ...item, triageStatus: 'classified', triage } : item));
        recordIncidentEvent(id, 'triaged', { category: triage.category, urgency: triage.urgency, confidence: triage.confidence });
        const provider = providers.find((item) => item.id === triage.suggestedProviderId);
        log('INFO', `${code} clasificada: ${triage.category}, ${triage.urgency}, ${provider?.name ?? 'proveedor pendiente'}`);
      })
      .catch(() => {
        setIncidents((current) => current.map((item) => item.id === id ? { ...item, triageStatus: 'failed' } : item));
        recordIncidentEvent(id, 'triage_failed', { failed: true });
        log('WARN', `${code}: triaje no disponible; revisión manual requerida`);
      });

    return code;
  };
  const resetDemo = () => {
    setIncidents(initialIncidents);
    setEvents(initialEvents);
    setIncidentEvents(initialIncidentEvents);
    setAttachments([]);
    setResidentRecords(residents);
    setVerificationSessions(initialVerificationSessions);
    nextIncidentNumber.current = Math.max(...initialIncidents.map((incident) => Number(incident.code.split('-')[1]))) + 1;
    nextAuditSequence.current = initialEvents.length + 1;
    nextDomainSequence.current = initialIncidentEvents.length + 1;
  };

  if (view === 'launcher') return <Launcher onOpen={setView} />;
  return (
    <div className="app-shell">
      <TopBar view={view} onBack={() => setView('launcher')} onSwitch={setView} onReset={resetDemo} />
      {view === 'operator' && <OperatorApp properties={properties} rooms={rooms} residents={residentRecords} complianceDecisions={complianceDecisions} providers={providers} incidents={incidents} incidentEvents={incidentEvents} attachments={attachments} events={events} onIncidentStatus={updateIncidentStatus} onConfirmTriage={confirmTriage} onCorrectTriage={correctTriage} />}
      {view === 'host' && <HostApp properties={properties} providers={providers} incidents={incidents} incidentEvents={incidentEvents} onIncidentStatus={updateIncidentStatus} onConfirmTriage={confirmTriage} onCorrectTriage={correctTriage} />}
      {view === 'resident' && <ResidentApp resident={residentRecords[0]} property={properties[0]} room={rooms.find((room) => room.id === residentRecords[0].roomId) ?? rooms[0]} verificationSession={verificationSessions.find((session) => session.residentId === residentRecords[0].id) ?? initialVerificationSessions[0]} incidents={incidents} onStartVerification={startVerification} onCreateIncident={createIncident} />}
    </div>
  );
}
