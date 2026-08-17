export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="brand" aria-label="Resident OS">
      <span className="brand__mark" aria-hidden="true">R</span>
      {!compact && <span className="brand__text">Resident <strong>OS</strong></span>}
    </div>
  );
}
