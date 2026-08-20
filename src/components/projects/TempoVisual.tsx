export default function TempoVisual() {
  return (
    <div className="project-visual phone-stage" aria-label="Tempo mobile product preview">
      <div className="phone phone-one">
        <div className="phone-speaker" />
        <div className="phone-content">
          <small>Good morning, Alex</small>
          <strong>Today’s care plan</strong>
          <div className="care-card care-card--dark"><i>08:30</i><b>Morning check-in</b></div>
          <div className="care-card"><i>12:00</i><b>Medication</b></div>
          <div className="care-card"><i>16:30</i><b>Activity</b></div>
        </div>
      </div>
      <div className="phone phone-two">
        <div className="phone-speaker" />
        <div className="phone-content">
          <small>Weekly progress</small>
          <strong>Feeling stronger</strong>
          <div className="progress-ring"><span>82%</span></div>
          <div className="progress-labels"><span>Recovery</span><b>On track</b></div>
        </div>
      </div>
    </div>
  );
}
