import { AlertTriangle, ArrowRight, Bot, Building2, Check, Wrench } from 'lucide-react';
import type { Incident, IncidentStatus, Property } from '../domain/types';
import { Badge } from './Badge';

export function HostApp({ properties, incidents, onIncidentStatus }: {
  properties: Property[];
  incidents: Incident[];
  onIncidentStatus: (id: string, status: IncidentStatus) => void;
}) {
  const openIncidents = incidents.filter((item) => item.status !== 'Resuelta');
  return (
    <main className="mobile-workspace">
      <section className="mobile-product">
        <header className="mobile-product__header"><div><p>Centro operativo</p><h1>Buenos días, Elena</h1></div><span className="avatar">E</span></header>
        <div className="property-chips" aria-label="Propiedades disponibles">
          {properties.map((property, index) => <button className={index === 0 ? 'is-active' : ''} key={property.id}>{property.name}</button>)}
        </div>
        <section className="host-focus">
          <div className="host-focus__icon"><AlertTriangle /></div>
          <div><Badge tone="danger">Requiere tu criterio</Badge><h2>{openIncidents[0]?.title ?? 'Sin incidencias urgentes'}</h2><p>{openIncidents[0]?.aiSummary ?? 'La cola está al día.'}</p></div>
        </section>
        <section className="host-section">
          <header><div><p>Cola priorizada</p><h2>Qué necesita atención</h2></div><Badge>{openIncidents.length}</Badge></header>
          <div className="host-list">
            {openIncidents.map((incident) => (
              <article key={incident.id}>
                <span className="host-list__icon">{incident.source === 'Smart Inbox' ? <Bot /> : <Wrench />}</span>
                <div><strong>{incident.title}</strong><small>{properties.find((item) => item.id === incident.propertyId)?.name}</small></div><ArrowRight />
              </article>
            ))}
          </div>
        </section>
        {openIncidents[0] && (
          <aside className="host-actionbar">
            <span>{openIncidents[0].id} · Decisión pendiente</span>
            <div><button onClick={() => onIncidentStatus(openIncidents[0].id, 'En curso')}>Asignar</button><button className="button-secondary" onClick={() => onIncidentStatus(openIncidents[0].id, 'Resuelta')}><Check /> Resolver</button></div>
          </aside>
        )}
      </section>
      <aside className="demo-context">
        <Building2 /><h2>Una sola app, varias propiedades.</h2>
        <p>Esta vista muestra el núcleo operativo del host. Smart Inbox y Brain Base permanecen en roadmap hasta validar el piloto con un operador de diseño.</p>
        <dl><div><dt>Modo</dt><dd>Copiloto</dd></div><div><dt>Umbral</dt><dd>85%</dd></div><div><dt>Datos</dt><dd>Simulados</dd></div></dl>
      </aside>
    </main>
  );
}
