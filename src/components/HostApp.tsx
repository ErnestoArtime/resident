import { AlertTriangle, ArrowRight, Building2, Check, LoaderCircle, Wrench } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { Incident, IncidentEvent, IncidentStatus, Property, Provider } from '../domain/types';
import { Badge } from './Badge';

export function HostApp({ properties, providers, incidents, incidentEvents, onIncidentStatus, onConfirmTriage, onCorrectTriage }: {
  properties: Property[];
  providers: Provider[];
  incidents: Incident[];
  incidentEvents: IncidentEvent[];
  onIncidentStatus: (id: string, status: IncidentStatus) => void;
  onConfirmTriage: (id: string) => void;
  onCorrectTriage: (id: string) => void;
}) {
  const [selectedPropertyId, setSelectedPropertyId] = useState(properties[0]?.id ?? '');
  const openIncidents = useMemo(
    () => incidents.filter((item) => item.propertyId === selectedPropertyId && item.status !== 'Resuelta'),
    [incidents, selectedPropertyId],
  );
  const [selectedIncidentId, setSelectedIncidentId] = useState<string | null>(null);
  const selectedIncident = openIncidents.find((incident) => incident.id === selectedIncidentId) ?? openIncidents[0];
  const suggestedProvider = providers.find((provider) => provider.id === selectedIncident?.triage?.suggestedProviderId);

  return (
    <main className="mobile-workspace">
      <section className="mobile-product">
        <header className="mobile-product__header"><div><p>Centro operativo</p><h1>Buenos días, Elena</h1></div><span className="avatar">E</span></header>
        <div className="property-chips" aria-label="Propiedades disponibles">
          {properties.map((property) => <button className={property.id === selectedPropertyId ? 'is-active' : ''} aria-pressed={property.id === selectedPropertyId} onClick={() => { setSelectedPropertyId(property.id); setSelectedIncidentId(null); }} key={property.id}>{property.name}</button>)}
        </div>
        <section className={`host-focus ${selectedIncident?.triageStatus === 'pending' ? 'host-focus--pending' : ''}`} aria-live="polite">
          <div className="host-focus__icon">{selectedIncident?.triageStatus === 'pending' ? <span className="spin"><LoaderCircle /></span> : <AlertTriangle />}</div>
          <div>
            <Badge tone={selectedIncident?.triageStatus === 'classified' ? 'danger' : selectedIncident?.triageStatus === 'confirmed' ? 'success' : 'neutral'}>
              {selectedIncident?.triageStatus === 'pending' ? 'Analizando' : selectedIncident?.triageStatus === 'confirmed' ? 'Proveedor asignado' : selectedIncident ? 'Requiere tu criterio' : 'Cola al día'}
            </Badge>
            {selectedIncident?.triage?.requiresHumanReview && <Badge tone="warning">Confianza baja · {Math.round(selectedIncident.triage.confidence * 100)}% · Revisión humana</Badge>}
            <h2>{selectedIncident?.title ?? 'Sin incidencias abiertas'}</h2>
            <p>{selectedIncident?.triage?.reason ?? (selectedIncident ? 'Clasificando categoría, prioridad y proveedor…' : 'No hay decisiones pendientes en esta propiedad.')}</p>
            {selectedIncident?.triage && <p className="triage-recommendation"><strong>{suggestedProvider?.name}</strong> · SLA {selectedIncident.triage.slaHours} h · {Math.round(selectedIncident.triage.confidence * 100)}% confianza</p>}
            {selectedIncident && <small>Historial: {incidentEvents.filter((event) => event.incidentId === selectedIncident.id).length} eventos auditados</small>}
          </div>
        </section>
        <section className="host-section">
          <header><div><p>Cola priorizada</p><h2>Qué necesita atención</h2></div><Badge>{openIncidents.length}</Badge></header>
          <div className="host-list">
            {openIncidents.map((incident) => (
              <button className={incident.id === selectedIncident?.id ? 'is-active' : ''} onClick={() => setSelectedIncidentId(incident.id)} key={incident.id}>
                <span className="host-list__icon"><Wrench /></span>
                <span><strong>{incident.title}</strong><small>{incident.code} · {incident.triage?.urgency ?? 'Analizando'}</small></span><ArrowRight />
              </button>
            ))}
          </div>
        </section>
        {selectedIncident && (
          <aside className="host-actionbar">
            <span>{selectedIncident.code} · {selectedIncident.triageStatus === 'pending' ? 'Triaje en curso' : selectedIncident.triageStatus === 'confirmed' ? 'Proveedor asignado' : 'Decisión pendiente'}</span>
            <div>
              {selectedIncident.triageStatus === 'classified' && <button onClick={() => onConfirmTriage(selectedIncident.id)}>{selectedIncident.triage?.requiresHumanReview ? 'Aceptar recomendación' : 'Confirmar proveedor'}</button>}
              {selectedIncident.triageStatus === 'classified' && selectedIncident.triage?.requiresHumanReview && <button className="button-secondary" onClick={() => onCorrectTriage(selectedIncident.id)}>Cambiar recomendación</button>}
              <button className="button-secondary" onClick={() => onIncidentStatus(selectedIncident.id, 'Resuelta')}><Check /> Resolver</button>
            </div>
          </aside>
        )}
      </section>
      <aside className="demo-context">
        <Building2 /><h2>Una sola app, varias propiedades.</h2>
        <p>El selector limita toda la cola al edificio activo. El host conserva la decisión final antes de asignar proveedor y activar el SLA.</p>
        <dl><div><dt>Modo</dt><dd>Copiloto</dd></div><div><dt>Umbral</dt><dd>85%</dd></div><div><dt>Datos</dt><dd>Simulados</dd></div></dl>
      </aside>
    </main>
  );
}
