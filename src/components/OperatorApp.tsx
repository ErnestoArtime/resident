import { AlertTriangle, ArrowRight, Building2, Check, Gauge, LayoutDashboard, ShieldCheck, Wrench, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { AuditEvent, ComplianceDecision, Incident, IncidentAttachment, IncidentEvent, IncidentStatus, IncidentUrgency, OperatorModule, Property, Provider, Resident, Room } from '../domain/types';
import { Badge } from './Badge';
import { Brand } from './Brand';

const modules: { id: OperatorModule; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'properties', label: 'Propiedades', icon: Building2 },
  { id: 'incidents', label: 'Incidencias', icon: Wrench },
];

const urgencyTone = (urgency?: IncidentUrgency) => urgency === 'Alta' ? 'danger' : urgency === 'Media' ? 'warning' : 'neutral';

export function OperatorApp({ properties, rooms, residents, complianceDecisions, providers, incidents, incidentEvents, attachments, events, onIncidentStatus, onConfirmTriage, onCorrectTriage }: {
  properties: Property[];
  rooms: Room[];
  residents: Resident[];
  complianceDecisions: ComplianceDecision[];
  providers: Provider[];
  incidents: Incident[];
  incidentEvents: IncidentEvent[];
  attachments: IncidentAttachment[];
  events: AuditEvent[];
  onIncidentStatus: (id: string, status: IncidentStatus) => void;
  onConfirmTriage: (id: string) => void;
  onCorrectTriage: (id: string) => void;
}) {
  const [module, setModule] = useState<OperatorModule>('dashboard');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const occupied = rooms.filter((room) => room.status === 'occupied').length;
  const capacity = rooms.length;
  const openIncidents = incidents.filter((item) => item.status !== 'Resuelta').length;
  const pendingDocuments = residents.filter((item) => item.documentStatus === 'Pendiente').length;
  const propertyResidents = useMemo(() => selectedProperty ? residents.filter((resident) => resident.propertyId === selectedProperty.id) : [], [residents, selectedProperty]);
  const selectedDecision = selectedProperty ? complianceDecisions.find((decision) => decision.propertyId === selectedProperty.id) : undefined;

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
              <article><span>Incidencias abiertas</span><strong>{openIncidents}</strong><small>{incidents.filter((item) => item.triage?.urgency === 'Alta' && item.status !== 'Resuelta').length} de prioridad alta</small></article>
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
                      <span className={`attention-icon attention-icon--${incident.triage?.urgency?.toLowerCase() ?? 'pending'}`}>{incident.triage?.urgency === 'Alta' ? <AlertTriangle /> : <Wrench />}</span>
                      <span><strong>{incident.title}</strong><small>{properties.find((item) => item.id === incident.propertyId)?.name} · {incident.createdAt}</small></span>
                      <Badge tone={urgencyTone(incident.triage?.urgency)}>{incident.triage?.urgency ?? 'Analizando'}</Badge>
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
                  <span className="property-index mono">{property.code}</span>
                  <span className="property-primary"><strong>{property.name}</strong><small>{property.address}</small></span>
                  <span><small>Ocupación</small><strong>{rooms.filter((room) => room.propertyId === property.id && room.status === 'occupied').length}/{rooms.filter((room) => room.propertyId === property.id).length}</strong></span>
                  <Badge tone={complianceDecisions.find((decision) => decision.propertyId === property.id)?.status === 'required' ? 'success' : 'neutral'}>{property.regime}</Badge>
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
                      <div className="incident-card__meta"><span className="mono">{incident.code}</span><Badge tone={urgencyTone(incident.triage?.urgency)}>{incident.triage?.urgency ?? 'Analizando'}</Badge></div>
                      <h3>{incident.title}</h3><p>{incident.description}</p>
                      <div className="ai-note" aria-live="polite"><Gauge /><span><strong>{incident.triageStatus === 'pending' ? 'Analizando incidencia…' : incident.triageStatus === 'failed' ? 'Revisión manual requerida' : incident.triage?.requiresHumanReview ? `Confianza baja · ${Math.round(incident.triage.confidence * 100)}% · Revisión humana` : 'Clasificación asistida'}</strong>{incident.triage?.reason ?? 'Calculando categoría, prioridad, proveedor y SLA.'}{incident.triage && <small>{providers.find((provider) => provider.id === incident.triage?.suggestedProviderId)?.name} · SLA {incident.triage.slaHours} h · {Math.round(incident.triage.confidence * 100)}% confianza</small>}</span></div>
                      <div className="incident-card__tags">
                        {incident.triage?.category && <Badge>{incident.triage.category}</Badge>}
                        {incident.commonArea && <Badge tone="accent">Zona común</Badge>}
                        {incident.attachmentIds.length > 0 && <Badge tone="accent">{incident.attachmentIds.length} adjunto{incident.attachmentIds.length > 1 ? 's' : ''} simulado{incident.attachmentIds.length > 1 ? 's' : ''}</Badge>}
                      </div>
                      <small>{properties.find((item) => item.id === incident.propertyId)?.name} · {incident.createdAt}</small>
                      {status !== 'Resuelta' && (
                        <div className="incident-actions">
                          {status === 'Nueva' && incident.triageStatus === 'classified' && <button onClick={() => onConfirmTriage(incident.id)}>{incident.triage?.requiresHumanReview ? 'Aceptar recomendación' : 'Confirmar proveedor'}</button>}
                          {status === 'Nueva' && incident.triageStatus === 'classified' && incident.triage?.requiresHumanReview && <button className="button-secondary" onClick={() => onCorrectTriage(incident.id)}>Cambiar recomendación</button>}
                          <button className="button-secondary" onClick={() => onIncidentStatus(incident.id, 'Resuelta')}><Check /> Resolver</button>
                        </div>
                      )}
                      <small>Historial: {incidentEvents.filter((event) => event.incidentId === incident.id).length} eventos auditados · {attachments.filter((attachment) => attachment.incidentId === incident.id).length} adjuntos</small>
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
            <p className="mono">{selectedProperty.code}</p><h2 id="property-drawer-title">{selectedProperty.name}</h2><p>{selectedProperty.address}</p>
            <div className="drawer-summary"><div><span>Ocupación</span><strong>{rooms.filter((room) => room.propertyId === selectedProperty.id && room.status === 'occupied').length}/{rooms.filter((room) => room.propertyId === selectedProperty.id).length}</strong></div><div><span>Modo IA</span><strong>{selectedProperty.aiMode}</strong></div></div>
            <section className="compliance-note">
              <ShieldCheck />
              <div><h3>Decisión de cumplimiento registrada</h3><p>{selectedDecision?.rationale}</p><Badge tone={selectedDecision?.status === 'required' ? 'success' : selectedDecision?.status === 'pending_review' ? 'warning' : 'neutral'}>SES.HOSPEDAJES {selectedDecision?.status === 'required' ? 'requerido' : selectedDecision?.status === 'pending_review' ? 'pendiente de revisión' : 'no aplicable'}</Badge><small>Por {selectedDecision?.decidedBy} · vigente desde {selectedDecision?.validFrom}</small></div>
            </section>
            <section>
              <h3>Residentes</h3>
              <div className="resident-list">
                {propertyResidents.map((resident) => (
                  <article key={resident.id}><span className="avatar">{resident.firstName.slice(0, 1)}</span><div><strong>{resident.firstName} · Hab. {rooms.find((room) => room.id === resident.roomId)?.label}</strong><small className="mono">{resident.code}</small></div><Badge tone={resident.documentStatus === 'Verificada' ? 'success' : 'warning'}>{resident.documentStatus}</Badge></article>
                ))}
              </div>
            </section>
          </aside>
        </div>
      )}
    </div>
  );
}
