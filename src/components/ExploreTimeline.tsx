import { educationHistory, workHistory } from '../data/experienceHistory';
import type { TimelineEntry } from '../data/experienceHistory';

const timelineEntries: TimelineEntry[] = [
  { ...educationHistory[0], type: 'education' as const },
  ...workHistory.map((entry) => ({ ...entry, type: 'work' as const })),
  { ...educationHistory[1], type: 'education' as const },
];

interface ExploreTimelineProps {
  onSelect: (entry: TimelineEntry) => void;
}

export default function ExploreTimeline({ onSelect }: ExploreTimelineProps) {
  return (
    <ol className="explore-timeline" aria-label="Professional experience timeline">
      {timelineEntries.map((entry) => (
        <li className={entry.type === 'education' ? 'is-education' : undefined} key={`${entry.organization}-${entry.title}`}>
          <button
            className="explore-timeline__trigger"
            type="button"
            aria-label={`Open details for ${entry.title} at ${entry.organization}`}
            onClick={() => onSelect(entry)}
          />
          <div className="explore-timeline__marker" aria-hidden="true" />
          {entry.type === 'education' && <span className="sr-only">Education: </span>}
          <p className="explore-timeline__date">{entry.dates}</p>
          <div className="explore-timeline__role">
            <h2>{entry.title}</h2>
            <p>{entry.organization}{entry.location ? ` · ${entry.location}` : ''}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
