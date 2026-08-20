interface SideProjectMarkerProps {
  title: string;
  logoSrc: string;
  onSelect: () => void;
}

export default function SideProjectMarker({ title, logoSrc, onSelect }: SideProjectMarkerProps) {
  return (
    <button
      className="side-project-marker"
      type="button"
      aria-label={`Open ${title} project details`}
      onClick={onSelect}
    >
      <span className="side-project-marker__card">
        <span className="side-project-marker__logo">
          <img src={logoSrc} alt="" width="64" height="64" />
        </span>
        <span className="side-project-marker__copy">
          <small>Side project · 01</small>
          <strong>{title}</strong>
        </span>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 8h9M9 4.5 12.5 8 9 11.5" />
        </svg>
      </span>

      <span className="side-project-marker__connector" aria-hidden="true" />
      <span className="side-project-marker__target" aria-hidden="true">
        <span />
      </span>
    </button>
  );
}
