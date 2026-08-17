import type { TriageResult } from '../domain/types';

const wait = (milliseconds: number) => new Promise((resolve) => window.setTimeout(resolve, milliseconds));

export async function mockTriageService(description: string, commonArea: boolean, delay = 850): Promise<TriageResult> {
  await wait(delay);
  const normalized = description.toLocaleLowerCase('es-ES');

  if (normalized.includes('[fallo-triaje]')) throw new Error('No se pudo completar el triaje simulado');

  if (normalized.includes('agua') || normalized.includes('ducha') || normalized.includes('caldera')) {
    return {
      category: 'Fontanería', urgency: 'Alta', confidence: 0.91,
      reason: 'La falta de agua caliente afecta a un servicio esencial.',
      suggestedProviderId: 'provider-fontaneria-garcia', slaHours: 2, requiresHumanReview: false,
    };
  }

  if (normalized.includes('luz') || normalized.includes('enchufe') || normalized.includes('electric')) {
    return {
      category: 'Electricidad', urgency: commonArea ? 'Media' : 'Baja', confidence: 0.89,
      reason: commonArea ? 'Afecta a una zona común y puede impactar a varios residentes.' : 'Avería eléctrica localizada sin riesgo descrito.',
      suggestedProviderId: 'provider-electricidad-norte', slaHours: commonArea ? 4 : 12, requiresHumanReview: false,
    };
  }

  return {
    category: 'Mantenimiento', urgency: 'Media', confidence: 0.68,
    reason: 'No hay suficientes señales para una asignación automática segura.',
    suggestedProviderId: 'provider-mantenimiento-centro', slaHours: 8, requiresHumanReview: true,
  };
}
