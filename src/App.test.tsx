import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('Resident OS demo', () => {
  it('opens the operator console from the launcher', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /abrir consola/i }));
    expect(screen.getByRole('heading', { name: /centro de operaciones/i })).toBeInTheDocument();
  });
  it('keeps the three role views reachable', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: /abrir consola/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /abrir centro operativo/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /abrir experiencia/i })).toBeInTheDocument();
  });
});
