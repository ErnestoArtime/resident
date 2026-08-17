import { useCallback, useEffect, useRef, useState } from 'react';
import { HostApp } from './components/HostApp';
import { Launcher } from './components/Launcher';
import { OperatorApp } from './components/OperatorApp';
import { ResidentApp } from './components/ResidentApp';
import { TopBar } from './components/TopBar';
import { complianceDecisions, initialEvents, initialIncidents, properties, providers, residents, rooms } from './data/demo';
import type { AuditEvent, Incident, IncidentStatus, NewIncidentInput, View } from './domain/types';
import { mockTriageService } from './services/mockTriageService';

const now = () => new Intl.DateTimeFormat('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date());

export function App() {
  const [view, setView] = useState<View>('launcher');
  const [incidents, setIncidents] = useState<Incident[]>(initialIncidents);
  const [events, setEvents] = useState<AuditEvent[]>(initialEvents);
  const nextIncidentNumber = useRef(Math.max(...initialIncidents.map((incident) => Number(incident.code.split('-')[1]))) + 1);
  const nextAuditSequence = useRef(initialEvents.length + 1);
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [view]);
  const log = useCallback((type: AuditEvent['type'], message: string) => {
    setEvents((current) => [...current, { id: `EV-${Date.now()}-${nextAuditSequence.current++}`, type, message, at: now() }]);
  }, []);
  const updateIncidentStatus = (id: string, status: IncidentStatus) => {
    setIncidents((current) => current.map((incident) => incident.id === id ? { ...incident, status } : incident));
    const code = incidents.find((incident) => incident.id === id)?.code ?? id;
    log('OK', `${code} cambia a “${status}”`);
  };
  const confirmTriage = (id: string) => {
    setIncidents((current) => current.map((incident) => incident.id === id && incident.triage
      ? { ...incident, triageStatus: 'confirmed', assignedProviderId: incident.triage.suggestedProviderId, status: 'En curso' }
      : incident));
    const incident = incidents.find((item) => item.id === id);
    const provider = providers.find((item) => item.id === incident?.triage?.suggestedProviderId);
    log('OK', `${incident?.code ?? id}: ${provider?.name ?? 'proveedor'} asignado y SLA activado`);
  };
  const createIncident = (input: NewIncidentInput) => {
    const id = globalThis.crypto?.randomUUID?.() ?? `incident-${Date.now()}`;
    const code = `INC-${nextIncidentNumber.current++}`;
    const incident: Incident = { ...input, id, code, status: 'Nueva', triageStatus: 'pending', createdAt: 'ahora' };
    setIncidents((current) => [incident, ...current]);
    log('WARN', `${code} recibido; iniciando triaje asistido`);

    void mockTriageService(input.description, input.commonArea)
      .then((triage) => {
        setIncidents((current) => current.map((item) => item.id === id ? { ...item, triageStatus: 'classified', triage } : item));
        const provider = providers.find((item) => item.id === triage.suggestedProviderId);
        log('INFO', `${code} clasificada: ${triage.category}, ${triage.urgency}, ${provider?.name ?? 'proveedor pendiente'}`);
      })
      .catch(() => {
        setIncidents((current) => current.map((item) => item.id === id ? { ...item, triageStatus: 'failed' } : item));
        log('WARN', `${code}: triaje no disponible; revisión manual requerida`);
      });

    return code;
  };
  const resetDemo = () => {
    setIncidents(initialIncidents);
    setEvents(initialEvents);
    nextIncidentNumber.current = Math.max(...initialIncidents.map((incident) => Number(incident.code.split('-')[1]))) + 1;
    nextAuditSequence.current = initialEvents.length + 1;
  };

  if (view === 'launcher') return <Launcher onOpen={setView} />;
  return (
    <div className="app-shell">
      <TopBar view={view} onBack={() => setView('launcher')} onSwitch={setView} onReset={resetDemo} />
      {view === 'operator' && <OperatorApp properties={properties} rooms={rooms} residents={residents} complianceDecisions={complianceDecisions} providers={providers} incidents={incidents} events={events} onIncidentStatus={updateIncidentStatus} onConfirmTriage={confirmTriage} />}
      {view === 'host' && <HostApp properties={properties} providers={providers} incidents={incidents} onIncidentStatus={updateIncidentStatus} onConfirmTriage={confirmTriage} />}
      {view === 'resident' && <ResidentApp resident={residents[0]} property={properties[0]} room={rooms.find((room) => room.id === residents[0].roomId) ?? rooms[0]} incidents={incidents} onCreateIncident={createIncident} />}
    </div>
  );
}
