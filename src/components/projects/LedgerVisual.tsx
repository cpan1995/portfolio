export default function LedgerVisual() {
  return (
    <div className="project-visual" aria-label="Ledger dashboard preview">
      <div className="browser-bar">
        <span /><span /><span />
        <small>ledger.app/overview</small>
      </div>
      <div className="dashboard-shell">
        <div className="dashboard-side">
          <strong>L/</strong>
          <i /><i /><i /><i />
        </div>
        <div className="dashboard-main">
          <div className="dashboard-title"><span /><b /></div>
          <div className="metric-row">
            <div><small>REVENUE</small><strong>$284K</strong></div>
            <div><small>GROWTH</small><strong>+18.4%</strong></div>
          </div>
          <div className="chart" aria-hidden="true">
            <svg viewBox="0 0 360 110" preserveAspectRatio="none">
              <path d="M0 91 C35 87,44 65,76 71 S130 90,154 61 S203 70,228 42 S270 48,296 23 S330 28,360 7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
