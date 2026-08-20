import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ExploreButton from './ExploreButton';
import ExperienceDetails from './ExperienceDetails';
import RoleCycler from './RoleCycler';

const assetPath = (name: string) => `${import.meta.env.BASE_URL}assets/hero/processed/${name}`;

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const departureTimerRef = useRef<number | undefined>(undefined);
  const navigate = useNavigate();
  const [isRoleComplete, setIsRoleComplete] = useState(false);
  const [isExperienceComplete, setIsExperienceComplete] = useState(false);
  const [isDeparting, setIsDeparting] = useState(false);

  const handleExplore = useCallback(() => {
    if (isDeparting) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      navigate('/explore');
      return;
    }

    setIsDeparting(true);
    departureTimerRef.current = window.setTimeout(() => navigate('/explore'), 680);
  }, [isDeparting, navigate]);

  useEffect(() => () => {
    if (departureTimerRef.current !== undefined) {
      window.clearTimeout(departureTimerRef.current);
    }
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let frameId: number | undefined;
    const updatePointer = (event: PointerEvent) => {
      if (frameId !== undefined) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        const bounds = hero.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
        const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
        hero.style.setProperty('--pointer-x', x.toFixed(4));
        hero.style.setProperty('--pointer-y', y.toFixed(4));
      });
    };
    const resetPointer = () => {
      hero.style.setProperty('--pointer-x', '0');
      hero.style.setProperty('--pointer-y', '0');
    };

    hero.addEventListener('pointermove', updatePointer);
    hero.addEventListener('pointerleave', resetPointer);
    return () => {
      if (frameId !== undefined) cancelAnimationFrame(frameId);
      hero.removeEventListener('pointermove', updatePointer);
      hero.removeEventListener('pointerleave', resetPointer);
    };
  }, []);

  return (
    <section
      className={`space-hero${isDeparting ? ' is-departing' : ''}`}
      id="top"
      aria-label="Portfolio hero"
      aria-busy={isDeparting}
      ref={heroRef}
    >
      <div className="hero-layer hero-layer--background" aria-hidden="true">
        <img src={assetPath('space-background-2560x1440.png')} alt="" width="2560" height="1440" />
      </div>

      <div className="hero-layer hero-layer--foreground" aria-hidden="true">
        <img src={assetPath('combined-foreground-cutout-2560x1440.png')} alt="" width="2560" height="1440" />
      </div>

      <div className="hero-copy">
        <RoleCycler onComplete={setIsRoleComplete} />
        <ExperienceDetails isActive={isRoleComplete} onComplete={setIsExperienceComplete} />
        <ExploreButton isVisible={isExperienceComplete} onActivate={handleExplore} />
      </div>
    </section>
  );
}
