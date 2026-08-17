import { AlertTriangle, ArrowRight, Building2, Check, Gauge, LayoutDashboard, ShieldCheck, Wrench, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { AuditEvent, Incident, IncidentStatus, OperatorModule, Property, Resident } from '../domain/types';
import { Badge } from './Badge';
import { Brand } from './Brand';

const modules: { id: OperatorModule; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'properties', label: 'Propiedades', icon: Building2 },
  { id: 'incidents', label: 'Incidencias', icon: Wrench },
];

const urgencyTone = (urgency: Incident['urgency']) => urgency === 'Alta' ? 'danger' : urgency === 'Media' ? 'warning' : 'neutral';

export function OperatorApp({ properties, residents, incidents, events, onIncidentStatus }: {
  properties: Property[];
  residents: Resident[];
  incidents: Incident[];
  events: AuditEvent[];
  onIncidentStatus: (id: string, status: IncidentStatus) => void;
}) {
  const [module, setModule] = useState<OperatorModule>('dashboard');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const occupied = properties.reduce((sum, item) => sum + item.occupancy.occupied, 0);
  const capacity = properties.reduce((sum, item) => sum + item.occupancy.total, 0);
  const openIncidents = incidents.filter((item) => item.status !== 'Resuelta').length;
  const pendingDocuments = residents.filter((item) => item.documentStatus === 'Pendiente').length;
  const propertyResidents = useMemo(() => selectedProperty ? residents.filter((resident) => resident.propertyId === selectedProperty.id) : [], [residents, selectedProperty]);

  return (
    <div className="operator-shell">
      <aside className="operator-nav">
        <Brand />
        <div className="tenant-label"><span>Tenant demo</span><strong>Colivia Madrid</strong></div>
        <nav aria-label="Módulos del operador">
          {modules.map(({ id, label, icon: Icon }) => (
            <button className={module === id ? 'is-active' : ''} aria-current={module === id ? 'page' : undefined} onClick={() => setModule(id)} key={id}>
              <Icon />{label}
            </button>
          ))}
        </nav>
        <p className="operator-nav__note">Nivel A · datos simulados</p>
      </aside>

      <main className="operator-main">
        {module === 'dashboard' && (
          <>
            <header className="page-heading">
              <div><p>Hoy, 17 de agosto</p><h1>Centro de operaciones</h1></div>
              <Badge tone="success"><span className="live-dot" /> Sincronización activa</Badge>
            </header>
            <section className="metric-strip" aria-label="Indicadores principales">
              <article><span>Ocupación</span><strong>{occupied}/{capacity}</strong><small>habitaciones activas</small></article>
              <article><span>Incidencias abiertas</span><strong>{openIncidents}</strong><small>{incidents.filter((item) => item.urgency === 'Alta' && item.status !== 'Resuelta').length} de prioridad alta</small></article>
              <article><span>Documentación</span><strong>{pendingDocuments}</strong><small>revisión pendiente</small></article>
              <article><span>Propiedades</span><strong>{properties.length}</strong><small>regímenes configurados</small></article>
            </section>
            <section className="dashboard-grid">
              <article className="ops-panel">
                <div className="panel-heading">
                  <div><h2>Atención necesaria</h2><p>Ordenado por impacto operativo.</p></div>
                  <button className="text-action" onClick={() => setModule('incidents')}>Ver incidencias <ArrowRight /></button>
                </div>
                <div className="attention-list">
                  {incidents.filter((item) => item.status !== 'Resuelta').map((incident) => (
                    <button key={incident.id} onClick={() => setModule('incidents')}>
                      <span className={`attention-icon attention-icon--${incident.urgency.toLowerCase()}`}>{incident.urgency === 'Alta' ? <AlertTriangle /> : <Wrench />}</span>
                      <span><strong>{incident.title}</strong><small>{properties.find((item) => item.id === incident.propertyId)?.name} · {incident.createdAt}</small></span>
                      <Badge tone={urgencyTone(incident.urgency)}>{incident.urgency}</Badge>
                    </button>
                  ))}
                </div>
              </article>
              <article className="system-terminal" aria-label="Registro de auditoría">
                <div className="terminal-heading"><span><i /> Registro auditable</span><code>LIVE</code></div>
                <div className="terminal-body">
                  {events.map((event) => (
                    <p key={event.id}><time>{event.at}</time><b className={`event-${event.type.toLowerCase()}`}>[{event.type}]</b><span>{event.message}</span></p>
                  ))}
                </div>
              </article>
            </section>
          </>
        )}

        {module === 'properties' && (
          <>
            <header className="page-heading"><div><p>Portafolio</p><h1>Propiedades y residentes</h1></div><Badge>{occupied} de {capacity} ocupadas</Badge></header>
            <section className="property-list">
              {properties.map((property) => (
                <button className="property-row" onClick={() => setSelectedProperty(property)} key={property.id}>
                  <span className="property-index mono">{property.id}</span>
                  <span className="property-primary"><strong>{property.name}</strong><small>{property.address}</small></span>
                  <span><small>Ocupación</small><strong>{property.occupancy.occupied}/{property.occupancy.total}</strong></span>
                  <Badge tone={property.sesEnabled ? 'success' : 'neutral'}>{property.regime}</Badge>
                  <Badge tone={property.aiMode === 'Autopiloto' ? 'accent' : 'neutral'}>{property.aiMode}</Badge>
                  <ArrowRight />
                </button>
              ))}
            </section>
          </>
        )}

        {module === 'incidents' && (
          <>
            <header className="page-heading"><div><p>Flujo operativo</p><h1>Incidencias</h1></div><Badge tone="warning">{openIncidents} abiertas</Badge></header>
            <section className="incident-board" aria-label="Panel de incidencias">
              {(['Nueva', 'En curso', 'Resuelta'] as IncidentStatus[]).map((status) => (
                <div className="incident-column" key={status}>
                  <header><h2>{status}</h2><span>{incidents.filter((item) => item.status === status).length}</span></header>
                  {incidents.filter((item) => item.status === status).map((incident) => (
                    <article className="incident-card" key={incident.id}>
                      <div className="incident-card__meta"><span className="mono">{incident.id}</span><Badge tone={urgencyTone(incident.urgency)}>{incident.urgency}</Badge></div>
                      <h3>{incident.title}</h3><p>{incident.description}</p>
                      <div className="ai-note"><Gauge /><span><strong>Clasificación asistida</strong>{incident.aiSummary}</span></div>
                      <div className="incident-card__tags">
                        <Badge>{incident.category}</Badge>
                        {incident.commonArea && <Badge tone="accent">Zona común</Badge>}
                        {incident.source === 'Smart Inbox' && <Badge tone="accent">Desde inbox</Badge>}
                      </div>
                      <small>{properties.find((item) => item.id === incident.propertyId)?.name} · {incident.createdAt}</small>
                      {status !== 'Resuelta' && (
                        <div className="incident-actions">
                          {status === 'Nueva' && <button onClick={() => onIncidentStatus(incident.id, 'En curso')}>Asignar técnico</button>}
                          <button className="button-secondary" onClick={() => onIncidentStatus(incident.id, 'Resuelta')}><Check /> Resolver</button>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              ))}
            </section>
          </>
        )}
      </main>

      {selectedProperty && (
        <div className="drawer-layer" role="presentation" onMouseDown={() => setSelectedProperty(null)}>
          <aside className="property-drawer" role="dialog" aria-modal="true" aria-labelledby="property-drawer-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="drawer-close" onClick={() => setSelectedProperty(null)} aria-label="Cerrar ficha"><X /></button>
            <p className="mono">{selectedProperty.id}</p><h2 id="property-drawer-title">{selectedProperty.name}</h2><p>{selectedProperty.address}</p>
            <div className="drawer-summary"><div><span>Ocupación</span><strong>{selectedProperty.occupancy.occupied}/{selectedProperty.occupancy.total}</strong></div><div><span>Modo IA</span><strong>{selectedProperty.aiMode}</strong></div></div>
            <section className="compliance-note">
              <ShieldCheck />
              <div><h3>Decisión de cumplimiento registrada</h3><p>{selectedProperty.sesReason}</p><Badge tone={selectedProperty.sesEnabled ? 'success' : 'neutral'}>SES.HOSPEDAJES {selectedProperty.sesEnabled ? 'activo' : 'no aplicable'}</Badge></div>
            </section>
            <section>
              <h3>Residentes</h3>
              <div className="resident-list">
                {propertyResidents.map((resident) => (
                  <article key={resident.id}><span className="avatar">{resident.firstName.slice(0, 1)}</span><div><strong>{resident.firstName} · Hab. {resident.room}</strong><small className="mono">{resident.id}</small></div><Badge tone={resident.documentStatus === 'Verificada' ? 'success' : 'warning'}>{resident.documentStatus}</Badge></article>
                ))}
              </div>
            </section>
          </aside>
        </div>
      )}
    </div>
  );
}
