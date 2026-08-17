import { useCallback, useEffect, useState } from 'react';
import { HostApp } from './components/HostApp';
import { Launcher } from './components/Launcher';
import { OperatorApp } from './components/OperatorApp';
import { ResidentApp } from './components/ResidentApp';
import { TopBar } from './components/TopBar';
import { initialEvents, initialIncidents, properties, residents } from './data/demo';
import type { AuditEvent, Incident, IncidentStatus, View } from './domain/types';

const now = () => new Intl.DateTimeFormat('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date());

export function App() {
  const [view, setView] = useState<View>('launcher');
  const [incidents, setIncidents] = useState<Incident[]>(initialIncidents);
  const [events, setEvents] = useState<AuditEvent[]>(initialEvents);
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [view]);
  const log = useCallback((type: AuditEvent['type'], message: string) => {
    setEvents((current) => [...current, { id: `EV-${Date.now()}`, type, message, at: now() }]);
  }, []);
  const updateIncidentStatus = (id: string, status: IncidentStatus) => {
    setIncidents((current) => current.map((incident) => incident.id === id ? { ...incident, status } : incident));
    log('OK', `${id} cambia a “${status}”`);
  };
  const createIncident = (input: Omit<Incident, 'id' | 'createdAt'>) => {
    const id = `INC-${301 + incidents.length}`;
    setIncidents((current) => [{ ...input, id, createdAt: 'ahora' }, ...current]);
    log('WARN', `${id} recibido desde la app del residente`);
  };
  const resetDemo = () => { setIncidents(initialIncidents); setEvents(initialEvents); };

  if (view === 'launcher') return <Launcher onOpen={setView} />;
  return (
    <div className="app-shell">
      <TopBar view={view} onBack={() => setView('launcher')} onSwitch={setView} onReset={resetDemo} />
      {view === 'operator' && <OperatorApp properties={properties} residents={residents} incidents={incidents} events={events} onIncidentStatus={updateIncidentStatus} />}
      {view === 'host' && <HostApp properties={properties} incidents={incidents} onIncidentStatus={updateIncidentStatus} />}
      {view === 'resident' && <ResidentApp onCreateIncident={createIncident} />}
    </div>
  );
}
