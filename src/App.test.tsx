import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { HostApp } from './components/HostApp';
import { initialIncidents, properties, providers } from './data/demo';
import { mockTriageService } from './services/mockTriageService';
import type { Incident } from './domain/types';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('Resident OS demo', () => {
  it('keeps the three role views reachable', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: /abrir consola/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /abrir centro operativo/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /abrir experiencia/i })).toBeInTheDocument();
  });

  it('filters the complete host queue when the property changes', () => {
    render(<HostApp properties={properties} providers={providers} incidents={initialIncidents} incidentEvents={[]} onIncidentStatus={vi.fn()} onConfirmTriage={vi.fn()} onCorrectTriage={vi.fn()} />);
    expect(screen.getAllByText('Agua caliente intermitente')).toHaveLength(2);

    fireEvent.click(screen.getByRole('button', { name: 'Argüelles 14' }));
    expect(screen.queryByText('Agua caliente intermitente')).not.toBeInTheDocument();
    expect(screen.getAllByText('Luz del rellano')).toHaveLength(2);

    fireEvent.click(screen.getByRole('button', { name: 'Retiro Suites' }));
    expect(screen.getByRole('heading', { name: 'Sin incidencias abiertas' })).toBeInTheDocument();
  });

  it('runs onboarding, triage and provider confirmation end to end', async () => {
    vi.useFakeTimers();
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /abrir experiencia/i }));

    fireEvent.click(screen.getByRole('button', { name: /continuar/i }));
    fireEvent.click(screen.getByRole('button', { name: /simular verificación/i }));
    await act(async () => { vi.advanceTimersByTime(650); });
    fireEvent.click(screen.getByRole('button', { name: /continuar/i }));
    fireEvent.click(screen.getByRole('button', { name: /entrar en mi espacio/i }));

    fireEvent.click(screen.getByRole('button', { name: /comunicar una incidencia/i }));
    fireEvent.click(screen.getByRole('button', { name: /añadir una foto/i }));
    expect(screen.getByText('pasillo.jpg')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /notificar incidencia/i }));
    await act(async () => { vi.advanceTimersByTime(500); });

    expect(screen.getByText('INC-303')).toBeInTheDocument();
    expect(screen.getByText(/analizando categoría, prioridad y sla/i)).toBeInTheDocument();

    await act(async () => {
      vi.advanceTimersByTime(850);
      await Promise.resolve();
    });
    expect(screen.getByText(/ya hemos clasificado el aviso/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Host' }));
    expect(screen.getByText(/electricidad norte/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /confirmar proveedor/i }));
    expect(screen.getAllByText(/proveedor asignado/i)).toHaveLength(2);

    fireEvent.click(screen.getByRole('button', { name: 'Operador' }));
    fireEvent.click(screen.getByRole('button', { name: 'Propiedades' }));
    fireEvent.click(screen.getByRole('button', { name: /Colivia Centro/ }));
    expect(screen.getByText('Verificada')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Cerrar ficha' }));
    fireEvent.click(screen.getByRole('button', { name: 'Incidencias' }));
    const inProgressCard = screen.getByText('INC-303').closest('article');
    expect(inProgressCard).not.toBeNull();
    expect(within(inProgressCard?.parentElement as HTMLElement).getByRole('heading', { name: 'En curso' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Host' }));
    fireEvent.click(screen.getByRole('button', { name: /resolver/i }));
    fireEvent.click(screen.getByRole('button', { name: 'Operador' }));
    fireEvent.click(screen.getByRole('button', { name: 'Incidencias' }));
    const resolvedCard = screen.getByText('INC-303').closest('article');
    expect(resolvedCard).not.toBeNull();
    expect(within(resolvedCard?.parentElement as HTMLElement).getByRole('heading', { name: 'Resuelta' })).toBeInTheDocument();
    expect(screen.getAllByText(/Historial: \d+ eventos auditados/).length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('button', { name: /reiniciar datos de demostración/i }));
    expect(screen.queryByText('INC-303')).not.toBeInTheDocument();
    expect(screen.getByText('Agua caliente intermitente')).toBeInTheDocument();
  });

  it('keeps low-confidence triage under human review', async () => {
    vi.useFakeTimers();
    const resultPromise = mockTriageService('Hay un problema difícil de describir', false, 20);
    await act(async () => { vi.advanceTimersByTime(20); });
    const result = await resultPromise;
    expect(result).toMatchObject({ category: 'Mantenimiento', confidence: 0.68, requiresHumanReview: true });
  });

  it('exposes low confidence and correction actions to the host', () => {
    const lowConfidenceIncident: Incident = {
      ...initialIncidents[0],
      id: '60000000-0000-4000-8000-000000000399',
      code: 'INC-399',
      title: 'Ruido extraño en la entrada',
      triage: { category: 'Mantenimiento', urgency: 'Media', confidence: 0.68, reason: 'No hay suficientes señales para una asignación automática segura.', suggestedProviderId: providers[2].id, slaHours: 8, requiresHumanReview: true },
    };
    const onCorrectTriage = vi.fn();
    render(<HostApp properties={properties} providers={providers} incidents={[lowConfidenceIncident]} incidentEvents={[]} onIncidentStatus={vi.fn()} onConfirmTriage={vi.fn()} onCorrectTriage={onCorrectTriage} />);
    expect(screen.getByText(/Confianza baja · 68% · Revisión humana/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /cambiar recomendación/i }));
    expect(onCorrectTriage).toHaveBeenCalledWith(lowConfidenceIncident.id);
  });
});
