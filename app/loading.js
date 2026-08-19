export default function Loading() {
  return (
    <div className="loading" role="status" aria-live="polite">
      <span className="visually-hidden">Inhalte werden geladen …</span>
      <div className="loading-bar" aria-hidden="true" />
    </div>
  );
}
