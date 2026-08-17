import { ArrowRight, Building2, House, Wrench } from 'lucide-react';
import type { View } from '../domain/types';
import { Brand } from './Brand';

const roles = [
  { view: 'operator' as const, icon: Building2, title: 'Operador', description: 'Ocupación, propiedades, residentes e incidencias en una vista auditable.', action: 'Abrir consola' },
  { view: 'host' as const, icon: Wrench, title: 'Host', description: 'Prioriza lo urgente y mantiene el control sobre cada decisión asistida.', action: 'Abrir centro operativo' },
  { view: 'resident' as const, icon: House, title: 'Residente', description: 'Entrada guiada y reporte de incidencias con lenguaje claro y humano.', action: 'Abrir experiencia' },
];

export function Launcher({ onOpen }: { onOpen: (view: Exclude<View, 'launcher'>) => void }) {
  return (
    <main className="launcher">
      <header className="launcher__header">
        <Brand />
        <span className="launch-badge">Presentación estratégica 2026</span>
      </header>
      <section className="launcher__intro">
        <div>
          <p className="launcher__status"><span /> Demo Nivel A · datos simulados</p>
          <h1>El sistema operativo para la experiencia del residente.</h1>
        </div>
        <p className="launcher__lede">
          Una capa de operaciones que conecta propiedades, residentes e incidencias sin sustituir
          el PMS que ya utiliza el operador.
        </p>
      </section>
      <section className="role-grid" aria-label="Selecciona una vista">
        {roles.map(({ view, icon: Icon, title, description, action }) => (
          <article className="role-card" key={view}>
            <Icon aria-hidden="true" />
            <div><h2>{title}</h2><p>{description}</p></div>
            <button className="text-action" onClick={() => onOpen(view)}>
              {action} <ArrowRight aria-hidden="true" />
            </button>
          </article>
        ))}
      </section>
      <footer className="launcher__footer">
        <span>Hoy · capa de operaciones con IA</span>
        <span>Mañana · Resident OS</span>
      </footer>
    </main>
  );
}
