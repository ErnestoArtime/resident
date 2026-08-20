import { ArrowLeft, ArrowRight, Camera, Check, CircleCheck, FileText, House, ImagePlus, LoaderCircle, Send, ShieldCheck, UserRound, X } from 'lucide-react';
import { useState } from 'react';
import type { Incident, NewIncidentInput, Property, Resident, Room, VerificationSession } from '../domain/types';

type ResidentScreen = 'onboarding' | 'home' | 'report' | 'success';
export function ResidentApp({ resident, property, room, verificationSession, incidents, onStartVerification, onCreateIncident }: {
  resident: Resident;
  property: Property;
  room: Room;
  verificationSession: VerificationSession;
  incidents: Incident[];
  onStartVerification: () => void;
  onCreateIncident: (incident: NewIncidentInput) => string;
}) {
  const [screen, setScreen] = useState<ResidentScreen>('onboarding');
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('lucia@example.com');
  const [phone, setPhone] = useState('+34 600 123 456');
  const [contactError, setContactError] = useState('');
  const [description, setDescription] = useState('La luz del pasillo parpadea desde esta mañana.');
  const [commonArea, setCommonArea] = useState(true);
  const [photoAdded, setPhotoAdded] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [createdIncidentCode, setCreatedIncidentCode] = useState<string | null>(null);
  const createdIncident = incidents.find((incident) => incident.code === createdIncidentCode);

  const continueOnboarding = () => {
    if (step === 1) {
      if (!email.includes('@') || phone.replace(/\D/g, '').length < 9) {
        setContactError('Introduce un email y un teléfono válidos para continuar.');
        return;
      }
      setContactError('');
      setStep(2);
      return;
    }
    if (step === 2 && verificationSession.status !== 'verified') return;
    if (step < 3) setStep(3);
    else setScreen('home');
  };

  const verifyIdentity = () => onStartVerification();

  const submitIncident = () => {
    if (!description.trim()) return;
    setIsSending(true);
    window.setTimeout(() => {
      const code = onCreateIncident({
        propertyId: property.id,
        residentId: resident.id,
        title: commonArea ? 'Luz del pasillo' : 'Incidencia en la habitación',
        description: description.trim(),
        commonArea,
        source: 'Residente',
        ...(photoAdded ? { attachment: { type: 'image' as const, mimeType: 'image/jpeg' } } : {}),
      });
      setCreatedIncidentCode(code);
      setIsSending(false);
      setScreen('success');
    }, 500);
  };

  const resetOnboarding = () => {
    setStep(1);
    setContactError('');
    setScreen('onboarding');
  };

  return (
    <main className="resident-workspace">
      <section className="resident-product">
        {screen === 'onboarding' && (
          <>
            <header className="resident-header"><div className="resident-logo"><House /></div><span>Tu llegada a {property.name}</span></header>
            <div className="step-track" aria-label={`Paso ${step} de 3`}>{[1, 2, 3].map((item) => <span className={item <= step ? 'is-active' : ''} key={item} />)}</div>
            <section className="onboarding-panel">
              {step === 1 && <><span className="onboarding-icon"><UserRound /></span><p className="overline">Paso 1 de 3</p><h1>Empecemos por ti.</h1><p>Confirma cómo podemos avisarte durante tu estancia.</p><label>Email<input aria-invalid={Boolean(contactError)} type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label><label>Teléfono<input aria-invalid={Boolean(contactError)} type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} /></label>{contactError && <p className="form-error" role="alert">{contactError}</p>}</>}
              {step === 2 && <><span className="onboarding-icon"><Camera /></span><p className="overline">Paso 2 de 3</p><h1>Verifica tu identidad.</h1><p>Comprobamos los datos necesarios al momento. La imagen del documento no se conserva.</p><button className={verificationSession.status === 'verified' ? 'document-action is-success' : 'document-action'} disabled={verificationSession.status === 'processing'} aria-busy={verificationSession.status === 'processing'} onClick={verifyIdentity}>{verificationSession.status === 'processing' ? <><span className="spin"><LoaderCircle /></span> Extrayendo datos…</> : verificationSession.status === 'verified' ? <><CircleCheck /> Identidad verificada</> : <><FileText /> Simular verificación</>}</button><small className="privacy-copy"><ShieldCheck /> Procesamiento efímero · sin copia almacenada</small></>}
              {step === 3 && <><span className="onboarding-icon onboarding-icon--success"><CircleCheck /></span><p className="overline">Paso 3 de 3</p><h1>Todo preparado.</h1><p>Revisa los datos antes de entrar en tu espacio.</p><dl className="review-list"><div><dt>Alojamiento</dt><dd>{property.name}</dd></div><div><dt>Habitación</dt><dd>{room.label}</dd></div><div><dt>Contacto</dt><dd>{email}</dd></div><div><dt>Entrada</dt><dd>18 ago, desde las 15:00</dd></div></dl></>}
            </section>
            <button className="resident-primary" disabled={step === 2 && verificationSession.status !== 'verified'} onClick={continueOnboarding}>{step === 3 ? 'Entrar en mi espacio' : 'Continuar'} <ArrowRight /></button>
          </>
        )}
        {screen === 'home' && (
          <>
            <header className="resident-home-header"><div><p>{property.name} · Hab. {room.label}</p><h1>Hola, {resident.firstName}.</h1></div><span className="avatar">{resident.firstName.slice(0, 1)}</span></header>
            <section className="stay-card"><span><House /></span><div><p>Tu estancia</p><h2>Todo listo para llegar</h2><small>Acceso disponible desde el 18 ago a las 15:00</small></div></section>
            {createdIncident && <section className="resident-incident-status" aria-live="polite"><small>{createdIncident.code}</small><strong>{createdIncident.triageStatus === 'pending' ? 'Analizando tu aviso' : createdIncident.status === 'En curso' ? 'Técnico asignado' : 'Aviso clasificado'}</strong><span>{createdIncident.triage?.reason ?? 'Estamos buscando el equipo adecuado.'}</span></section>}
            <section className="resident-options"><h2>¿Qué necesitas?</h2><button onClick={() => setScreen('report')}><span><ImagePlus /></span><span><strong>Comunicar una incidencia</strong><small>Cuéntanos qué ocurre y te mantenemos al día.</small></span><ArrowRight /></button></section>
          </>
        )}
        {screen === 'report' && (
          <>
            <header className="resident-subheader"><button onClick={() => setScreen('home')} aria-label="Volver"><ArrowLeft /></button><span>Nueva incidencia</span><i /></header>
            <section className="report-panel"><p className="overline">Te ayudamos</p><h1>¿Qué ha ocurrido?</h1><p>Describe el problema con tus palabras. Lo enviaremos al equipo adecuado.</p><label>Descripción<textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={5} /></label>{photoAdded ? <div className="attachment-preview"><ImagePlus /><span><strong>pasillo.jpg</strong><small>Foto simulada · 1,2 MB</small></span><button aria-label="Quitar foto" onClick={() => setPhotoAdded(false)}><X /></button></div> : <button className="attachment-button" onClick={() => setPhotoAdded(true)}><ImagePlus /> Añadir una foto</button>}<label className="check-row"><input type="checkbox" checked={commonArea} onChange={(event) => setCommonArea(event.target.checked)} /><span><strong>Es una zona compartida</strong><small>Avisaremos también a los demás residentes.</small></span></label></section>
            <button className="resident-primary" disabled={isSending || !description.trim()} onClick={submitIncident}>{isSending ? 'Enviando…' : 'Notificar incidencia'} <Send /></button>
          </>
        )}
        {screen === 'success' && (
          <section className="success-panel"><span><Check /></span><p className="overline">Aviso recibido</p><h1>Ya estamos en ello.</h1><p>{createdIncident?.triageStatus === 'classified' ? 'Ya hemos clasificado el aviso y recomendado un proveedor al host.' : 'Estamos clasificando el aviso y buscando el equipo adecuado.'}</p><div className="success-reference"><small>Referencia</small><strong className="mono">{createdIncidentCode}</strong><span>{createdIncident?.triageStatus === 'pending' ? 'Analizando categoría, prioridad y SLA…' : createdIncident?.triage?.reason}</span></div><button className="resident-primary" onClick={() => setScreen('home')}>Volver a mi espacio</button></section>
        )}
      </section>
      <aside className="demo-context demo-context--resident"><ShieldCheck /><h2>Privacidad desde el primer paso.</h2><p>La demo refleja el rediseño documental recomendado: extracción puntual, datos mínimos y ninguna copia del documento persistida.</p><button className="text-action" onClick={resetOnboarding}>Reiniciar onboarding <ArrowRight /></button></aside>
    </main>
  );
}
