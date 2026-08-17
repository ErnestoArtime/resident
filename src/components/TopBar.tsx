import { ArrowLeft, RotateCcw } from 'lucide-react';
import type { View } from '../domain/types';
import { Brand } from './Brand';

export function TopBar({ view, onBack, onSwitch, onReset }: {
  view: Exclude<View, 'launcher'>;
  onBack: () => void;
  onSwitch: (view: Exclude<View, 'launcher'>) => void;
  onReset: () => void;
}) {
  return (
    <header className="topbar">
      <button className="icon-button" onClick={onBack} aria-label="Volver al menú principal"><ArrowLeft /></button>
      <Brand />
      <nav className="view-switcher" aria-label="Cambiar de vista">
        {(['operator', 'host', 'resident'] as const).map((item) => (
          <button className={item === view ? 'is-active' : ''} aria-pressed={item === view} onClick={() => onSwitch(item)} key={item}>
            {item === 'operator' ? 'Operador' : item === 'host' ? 'Host' : 'Residente'}
          </button>
        ))}
      </nav>
      <button className="icon-button" onClick={onReset} aria-label="Reiniciar datos de demostración"><RotateCcw /></button>
    </header>
  );
}
