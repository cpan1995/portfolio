import { useEffect, useRef, useState } from 'react';

const experienceDetails = [
  { years: '4+', detail: 'years in software development' },
  { years: '3+', detail: 'years in systems engineering and production operations' },
  { years: '7+', detail: 'years across government, media, hospitality, and proptech' },
];

const TYPE_DELAY = 18;
const LINE_PAUSE = 150;

interface ExperienceDetailsProps {
  isActive: boolean;
  onComplete: (isComplete: boolean) => void;
}

export default function ExperienceDetails({ isActive, onComplete }: ExperienceDetailsProps) {
  const [lineIndex, setLineIndex] = useState(0);
  const [characterCounts, setCharacterCounts] = useState(() => experienceDetails.map(() => 0));
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const hasCompleted = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => setPrefersReducedMotion(mediaQuery.matches);
    const updateVisibility = () => setIsPageVisible(document.visibilityState === 'visible');

    updateMotionPreference();
    updateVisibility();
    mediaQuery.addEventListener('change', updateMotionPreference);
    document.addEventListener('visibilitychange', updateVisibility);

    return () => {
      mediaQuery.removeEventListener('change', updateMotionPreference);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!isActive || hasCompleted.current) return undefined;

    if (prefersReducedMotion) {
      setCharacterCounts(experienceDetails.map(({ detail }) => detail.length));
      hasCompleted.current = true;
      onComplete(true);
      return undefined;
    }

    if (!isPageVisible) return undefined;

    const currentDetail = experienceDetails[lineIndex].detail;
    const currentCount = characterCounts[lineIndex];

    if (currentCount < currentDetail.length) {
      const timer = window.setTimeout(() => {
        setCharacterCounts((counts) => counts.map((count, index) => (
          index === lineIndex ? count + 1 : count
        )));
      }, TYPE_DELAY);
      return () => window.clearTimeout(timer);
    }

    if (lineIndex < experienceDetails.length - 1) {
      const timer = window.setTimeout(() => setLineIndex((index) => index + 1), LINE_PAUSE);
      return () => window.clearTimeout(timer);
    }

    hasCompleted.current = true;
    onComplete(true);
    return undefined;
  }, [characterCounts, isActive, isPageVisible, lineIndex, onComplete, prefersReducedMotion]);

  return (
    <>
      <span className="sr-only">
        Experience overview: {experienceDetails.map(({ years, detail }) => `${years} ${detail}`).join('; ')}
      </span>
      <ul className={`experience-details${isActive ? ' is-active' : ''}`} aria-hidden="true">
        {experienceDetails.map(({ years, detail }, index) => {
          const hasStarted = isActive && index <= lineIndex;
          const visibleDetail = detail.slice(0, characterCounts[index]);
          const isTyping = index === lineIndex && characterCounts[index] < detail.length;

          return (
            <li key={detail}>
              <strong>{hasStarted ? years : ''}</strong>
              <span>
                {visibleDetail}
                {hasStarted && isTyping && <i className="experience-details__cursor" />}
              </span>
            </li>
          );
        })}
      </ul>
    </>
  );
}
