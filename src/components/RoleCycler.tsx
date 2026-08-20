import { useEffect, useState } from 'react';

const roles = [
  'SysAdmin',
  'System Engineer',
  'Software Engineer',
  'AI Software Engineer',
];

const TYPE_DELAY = 42;
const DELETE_DELAY = 16;
const HOLD_DELAY = 550;
const ROLE_GAP_DELAY = 100;

type RolePhase = 'typing' | 'deleting' | 'complete';

interface RoleCyclerProps {
  onComplete: (isComplete: boolean) => void;
}

export default function RoleCycler({ onComplete }: RoleCyclerProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [characterCount, setCharacterCount] = useState(0);
  const [phase, setPhase] = useState<RolePhase>('typing');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);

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
    if (prefersReducedMotion) {
      const finalRoleIndex = roles.length - 1;
      setRoleIndex(finalRoleIndex);
      setCharacterCount(roles[finalRoleIndex].length);
      setPhase('complete');
      onComplete(true);
      return undefined;
    }

    if (!isPageVisible) return undefined;

    const role = roles[roleIndex];
    let delay: number;
    let nextStep: () => void;

    if (phase === 'typing') {
      if (characterCount < role.length) {
        delay = TYPE_DELAY;
        nextStep = () => setCharacterCount((count) => count + 1);
      } else if (roleIndex < roles.length - 1) {
        delay = HOLD_DELAY;
        nextStep = () => setPhase('deleting');
      } else {
        setPhase('complete');
        onComplete(true);
        return undefined;
      }
    } else if (phase === 'deleting') {
      if (characterCount > 0) {
        delay = DELETE_DELAY;
        nextStep = () => setCharacterCount((count) => count - 1);
      } else {
        delay = ROLE_GAP_DELAY;
        nextStep = () => {
          setRoleIndex((index) => index + 1);
          setPhase('typing');
        };
      }
    } else {
      return undefined;
    }

    const timer = window.setTimeout(nextStep, delay);
    return () => window.clearTimeout(timer);
  }, [characterCount, isPageVisible, onComplete, phase, prefersReducedMotion, roleIndex]);

  const currentRole = roles[roleIndex].slice(0, characterCount);
  const progress = `${String(roleIndex + 1).padStart(2, '0')}—${String(roles.length).padStart(2, '0')}`;

  return (
    <div className="role-cycler">
      <span className="sr-only">Career progression: {roles.join(', ')}</span>
      <p className="role-cycler__meta" aria-hidden="true">HATS.LOG / {progress}</p>
      <p className="role-cycler__line" aria-hidden="true">
        <span className="role-cycler__prompt">›</span>
        <span>{currentRole}</span>
        <span className="role-cycler__cursor" />
      </p>
    </div>
  );
}
