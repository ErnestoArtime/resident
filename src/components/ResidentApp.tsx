import { ArrowLeft, ArrowRight, Camera, Check, CircleCheck, FileText, House, ImagePlus, Send, ShieldCheck, UserRound } from 'lucide-react';
import { useState } from 'react';
import type { Incident } from '../domain/types';

type ResidentScreen = 'onboarding' | 'home' | 'report' | 'success';

export function ResidentApp({ onCreateIncident }: { onCreateIncident: (incident: Omit<Incident, 'id' | 'createdAt'>) => void }) {
  const [screen, setScreen] = useState<ResidentScreen>('onboarding');
  const [step, setStep] = useState(1);
  const [description, setDescription] = useState('La luz del pasillo parpadea desde esta mañana.');
  const [commonArea, setCommonArea] = useState(true);
  const [isSending, setIsSending] = useState(false);

  const continueOnboarding = () => step < 3 ? setStep((current) => current + 1) : setScreen('home');
  const submitIncident = () => {
    if (!description.trim()) return;
    setIsSending(true);
    window.setTimeout(() => {
      onCreateIncident({ propertyId: 'PROP-101', title: 'Luz del pasillo', description: description.trim(), category: 'Electricidad', urgency: 'Media', status: 'Nueva', commonArea, source: 'Residente', aiSummary: 'Zona común detectada. Revisar luminaria y confirmar disponibilidad del técnico.' });
      setIsSending(false);
      setScreen('success');
    }, 700);
  };

  return (
    <main className="resident-workspace">
      <section className="resident-product">
        {screen === 'onboarding' && (
          <>
            <header className="resident-header"><div className="resident-logo"><House /></div><span>Tu llegada a Colivia Centro</span></header>
            <div className="step-track" aria-label={`Paso ${step} de 3`}>{[1, 2, 3].map((item) => <span className={item <= step ? 'is-active' : ''} key={item} />)}</div>
            <section className="onboarding-panel">
              {step === 1 && <><span className="onboarding-icon"><UserRound /></span><p className="overline">Paso 1 de 3</p><h1>Empecemos por ti.</h1><p>Confirma cómo podemos avisarte durante tu estancia.</p><label>Email<input type="email" defaultValue="lucia@example.com" /></label><label>Teléfono<input type="tel" defaultValue="+34 600 123 456" /></label></>}
              {step === 2 && <><span className="onboarding-icon"><Camera /></span><p className="overline">Paso 2 de 3</p><h1>Verifica tu identidad.</h1><p>Comprobamos los datos necesarios al momento. La imagen del documento no se conserva.</p><button className="document-action"><FileText /> Simular verificación</button><small className="privacy-copy"><ShieldCheck /> Procesamiento efímero · sin copia almacenada</small></>}
              {step === 3 && <><span className="onboarding-icon onboarding-icon--success"><CircleCheck /></span><p className="overline">Paso 3 de 3</p><h1>Todo preparado.</h1><p>Revisa los datos antes de entrar en tu espacio.</p><dl className="review-list"><div><dt>Alojamiento</dt><dd>Colivia Centro</dd></div><div><dt>Habitación</dt><dd>2B</dd></div><div><dt>Entrada</dt><dd>18 ago, desde las 15:00</dd></div></dl></>}
            </section>
            <button className="resident-primary" onClick={continueOnboarding}>{step === 3 ? 'Entrar en mi espacio' : 'Continuar'} <ArrowRight /></button>
          </>
        )}
        {screen === 'home' && (
          <>
            <header className="resident-home-header"><div><p>Colivia Centro · Hab. 2B</p><h1>Hola, Lucía.</h1></div><span className="avatar">L</span></header>
            <section className="stay-card"><span><House /></span><div><p>Tu estancia</p><h2>Todo listo para llegar</h2><small>Acceso disponible desde mañana a las 15:00</small></div></section>
            <section className="resident-options"><h2>¿Qué necesitas?</h2><button onClick={() => setScreen('report')}><span><ImagePlus /></span><span><strong>Comunicar una incidencia</strong><small>Cuéntanos qué ocurre y te mantenemos al día.</small></span><ArrowRight /></button></section>
          </>
        )}
        {screen === 'report' && (
          <>
            <header className="resident-subheader"><button onClick={() => setScreen('home')} aria-label="Volver"><ArrowLeft /></button><span>Nueva incidencia</span><i /></header>
            <section className="report-panel"><p className="overline">Te ayudamos</p><h1>¿Qué ha ocurrido?</h1><p>Describe el problema con tus palabras. Lo enviaremos al equipo adecuado.</p><label>Descripción<textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={5} /></label><button className="attachment-button"><ImagePlus /> Añadir una foto</button><label className="check-row"><input type="checkbox" checked={commonArea} onChange={(event) => setCommonArea(event.target.checked)} /><span><strong>Es una zona compartida</strong><small>Avisaremos también a los demás residentes.</small></span></label></section>
            <button className="resident-primary" disabled={isSending || !description.trim()} onClick={submitIncident}>{isSending ? 'Enviando…' : 'Notificar incidencia'} <Send /></button>
          </>
        )}
        {screen === 'success' && (
          <section className="success-panel"><span><Check /></span><p className="overline">Aviso recibido</p><h1>Ya estamos en ello.</h1><p>Estamos localizando al técnico disponible. Verás cualquier novedad en esta pantalla.</p><div className="success-reference"><small>Referencia</small><strong className="mono">INC-304</strong></div><button className="resident-primary" onClick={() => setScreen('home')}>Volver a mi espacio</button></section>
        )}
      </section>
      <aside className="demo-context demo-context--resident"><ShieldCheck /><h2>Privacidad desde el primer paso.</h2><p>La demo refleja el rediseño documental recomendado: extracción puntual, datos mínimos y ninguna copia del documento persistida.</p><button className="text-action" onClick={() => { setStep(1); setScreen('onboarding'); }}>Reiniciar onboarding <ArrowRight /></button></aside>
    </main>
  );
}
