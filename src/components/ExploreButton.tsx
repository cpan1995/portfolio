import { Link } from 'react-router-dom';

interface ExploreButtonProps {
  isVisible: boolean;
  onActivate: () => void;
}

export default function ExploreButton({ isVisible, onActivate }: ExploreButtonProps) {
  return (
    <Link
      className={`explore-button${isVisible ? ' is-visible' : ''}`}
      to="/explore"
      aria-label="Explore portfolio"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      onClick={(event) => {
        event.preventDefault();
        onActivate();
      }}
    >
      <span>Explore</span>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3.5 8h8.25M8.75 5l3 3-3 3" />
      </svg>
    </Link>
  );
}
