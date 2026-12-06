import { useEffect, useRef, useState } from 'react';
import { hero, site } from '../../../content/portfolio';
import type { IProject } from '../../../types/projectInterface';
import styles from './Hero.module.css';

type FeatureId = 'agentic' | 'bloome' | 'farmcast';

const featureDetails: Record<FeatureId, { title: string; subtitle: string; metric: string; metricLabel: string; tags: string[] }> = {
  agentic: {
    title: 'AgenticApp.CV',
    subtitle: 'AI résumé tools, ATS analysis and an employer job board.',
    metric: 'Live',
    metricLabel: 'subscription SaaS',
    tags: ['AI workflows', 'Paystack billing', 'PDF export'],
  },
  bloome: {
    title: 'Bloome-two',
    subtitle: 'A private cycle calendar with timezone-safe reminders.',
    metric: 'PWA',
    metricLabel: 'with push reminders',
    tags: ['Web push', 'Apple Shortcuts', 'Next.js'],
  },
  farmcast: {
    title: 'FarmCast',
    subtitle: 'Weather intelligence translated into practical farm decisions.',
    metric: '3 days',
    metricLabel: 'of actionable field outlook',
    tags: ['Weather data', 'Decision engine', 'Next.js'],
  },
};

interface HeroProps {
  projects: IProject[];
}

const ParticleField = ({ paused }: { paused: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let frame = 0;
    let isPaused = paused || reducedMotion.matches;
    const pointer = { x: -1000, y: -1000 };
    const points: { x: number; y: number; vx: number; vy: number; radius: number }[] = [];

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      points.length = 0;
      const count = Math.min(170, Math.floor((width * height) / 6500));
      for (let index = 0; index < count; index += 1) {
        points.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          radius: Math.random() * 1.7 + 0.85,
        });
      }
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      points.forEach((point, index) => {
        const dx = pointer.x - point.x;
        const dy = pointer.y - point.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 155 && distance > 0) {
          point.vx -= (dx / distance) * 0.014;
          point.vy -= (dy / distance) * 0.014;
        }
        point.vx *= 0.995;
        point.vy *= 0.995;
        point.x += point.vx;
        point.y += point.vy;
        if (point.x < 0 || point.x > width) point.vx *= -1;
        if (point.y < 0 || point.y > height) point.vy *= -1;

        context.beginPath();
        context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
        context.fillStyle = 'rgba(31, 116, 107, 0.78)';
        context.fill();

        for (let next = index + 1; next < points.length; next += 1) {
          const other = points[next];
          const gap = Math.hypot(point.x - other.x, point.y - other.y);
          if (gap < 112) {
            context.beginPath();
            context.moveTo(point.x, point.y);
            context.lineTo(other.x, other.y);
            context.strokeStyle = `rgba(31, 116, 107, ${(1 - gap / 112) * 0.24})`;
            context.lineWidth = 0.9;
            context.stroke();
          }
        }
      });
      if (!isPaused) frame = window.requestAnimationFrame(draw);
    };

    const setPointer = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
    };
    const clearPointer = () => {
      pointer.x = -1000;
      pointer.y = -1000;
    };
    const onMotionPreferenceChange = () => {
      isPaused = reducedMotion.matches || paused;
      window.cancelAnimationFrame(frame);
      if (!isPaused) draw();
    };

    const observer = new ResizeObserver(resize);
    const interactionTarget = canvas.parentElement;
    observer.observe(canvas);
    interactionTarget?.addEventListener('pointermove', setPointer);
    interactionTarget?.addEventListener('pointerleave', clearPointer);
    reducedMotion.addEventListener('change', onMotionPreferenceChange);
    resize();
    draw();

    return () => {
      observer.disconnect();
      interactionTarget?.removeEventListener('pointermove', setPointer);
      interactionTarget?.removeEventListener('pointerleave', clearPointer);
      reducedMotion.removeEventListener('change', onMotionPreferenceChange);
      window.cancelAnimationFrame(frame);
    };
  }, [paused]);

  return (
    <canvas ref={canvasRef} className={styles.particles} aria-hidden="true" />
  );
};

export const Hero = ({ projects }: HeroProps) => {
  const [activeFeature, setActiveFeature] = useState<FeatureId>('agentic');
  const [motionPaused, setMotionPaused] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    if (motionPaused || isInteracting || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const order: FeatureId[] = ['agentic', 'bloome', 'farmcast'];
    const timer = window.setTimeout(() => {
      setActiveFeature((current) => order[(order.indexOf(current) + 1) % order.length]);
    }, 5200);
    return () => window.clearTimeout(timer);
  }, [activeFeature, motionPaused, isInteracting]);
  const activeProject = projects.find((project) => {
    const title = project.title.toLowerCase();
    return activeFeature === 'agentic'
      ? title === 'agenticapp.cv'
      : activeFeature === 'farmcast'
        ? title === 'farmcast'
        : false;
  });
  const details = featureDetails[activeFeature];

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <ParticleField paused={motionPaused} />
      <div className={styles.glow} aria-hidden="true" />
      <div className="container">
        <div className={styles.meta}>
          <span className={styles.kicker}>Full-stack engineer</span>
          <span className={styles.metaRule} aria-hidden="true" />
          <span>{site.location}</span>
        </div>

        <div className={styles.grid}>
          <div className={styles.copy}>
            <p className={styles.name}>{site.name}<span>.</span></p>
            <h1 id="hero-heading" className={styles.claim}>
              I make software that <em>earns its keep.</em>
            </h1>
            <p className={styles.intro}>{hero.intro}</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#work">
                Explore my work <span aria-hidden="true">↘</span>
              </a>
              <a className={styles.textLink} href={site.resumeUrl} target="_blank" rel="noopener noreferrer">
                Download résumé <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p className={styles.location}>
              <span className={styles.availabilityDot} aria-hidden="true" />
              Available for remote roles · GMT+1
            </p>
          </div>

          <div
            className={styles.visual}
            onPointerEnter={() => setIsInteracting(true)}
            onPointerLeave={() => setIsInteracting(false)}
            onFocusCapture={() => setIsInteracting(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsInteracting(false);
            }}
          >
            <div className={styles.orbit} aria-hidden="true" />
            <div className={`${styles.metric} ${styles.metricTop}`}>
              <strong>{activeFeature === 'agentic' ? '200%+' : activeFeature === 'bloome' ? 'PWA' : '3 days'}</strong>
              <span>{activeFeature === 'agentic' ? 'active user growth' : activeFeature === 'bloome' ? 'installable with push' : 'actionable outlook'}</span>
            </div>
            <article className={styles.productCard}>
              <div className={styles.cardTop}>
                <span className={styles.windowDots} aria-hidden="true"><i /><i /><i /></span>
                <span>PRODUCT SNAPSHOT</span>
              </div>
              <div className={styles.preview}>
                {activeProject?.previews[0] ? (
                  <img src={activeProject.previews[0]} alt={`${activeProject.title} interface preview`} />
                ) : activeFeature === 'bloome' ? (
                  <div className={styles.calendarPreview} aria-label="Cycle calendar illustration">
                    <div><span>JUNE 2026</span><strong>Cycle day 12</strong></div>
                    <div className={styles.calendarDays} aria-hidden="true">
                      {Array.from({ length: 14 }, (_, index) => (
                        <i key={index} className={index === 11 ? styles.calendarActive : index < 4 ? styles.calendarPeriod : ''}>{index + 1}</i>
                      ))}
                    </div>
                    <small>Reminder set · 8:00 AM</small>
                  </div>
                ) : (
                  <div className={styles.emptyPreview}>{details.title}</div>
                )}
              </div>
              <div className={styles.productInfo}>
                <div>
                  <p className={styles.productEyebrow}>{details.title}</p>
                  <p className={styles.productDescription}>{details.subtitle}</p>
                </div>
                <div className={styles.metricBottom}>
                  <strong>{details.metric}</strong>
                  <span>{details.metricLabel}</span>
                </div>
              </div>
              <div className={styles.tags}>
                {details.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </article>
            <div className={`${styles.metric} ${styles.metricBottomFloat}`}>
              <strong>{activeFeature === 'agentic' ? '−40%' : activeFeature === 'bloome' ? '3 themes' : '24h'}</strong>
              <span>{activeFeature === 'agentic' ? 'repeat API calls' : activeFeature === 'bloome' ? 'switchable styles' : 'hour-by-hour forecast'}</span>
            </div>
              <div className={styles.featurePicker} role="group" aria-label="Featured project">
              {(Object.keys(featureDetails) as FeatureId[]).map((feature) => (
                <button
                  key={feature}
                  type="button"
                  className={styles.featureButton}
                  aria-pressed={activeFeature === feature}
                  onClick={() => setActiveFeature(feature)}
                >
                  {featureDetails[feature].title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <button
        className={styles.motionToggle}
        type="button"
        aria-pressed={motionPaused}
        onClick={() => setMotionPaused((value) => !value)}
      >
        {motionPaused ? 'Resume ambient motion' : 'Pause ambient motion'}
      </button>
    </section>
  );
};
