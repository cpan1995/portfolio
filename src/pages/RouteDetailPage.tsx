import { Link } from 'react-router-dom';

interface RouteDetailPageProps {
  number: string;
  title: string;
}

export default function RouteDetailPage({ number, title }: RouteDetailPageProps) {
  return (
    <main className="route-page route-page--detail" id="main">
      <nav className="route-nav" aria-label="Breadcrumb">
        <Link to="/home">Home</Link>
        <span>/</span>
        <Link to="/explore">Explore</Link>
        <span>/ {title}</span>
      </nav>

      <div className="route-page__heading">
        <p>{number} / Explore</p>
        <h1>{title}</h1>
      </div>

      <Link className="route-back-link" to="/explore">
        <span aria-hidden="true">←</span> Back to explore
      </Link>
    </main>
  );
}
