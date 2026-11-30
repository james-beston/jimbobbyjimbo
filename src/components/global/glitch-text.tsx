// components/glitch-text.tsx
'use client';

import { useEffect, useRef } from 'react';

const rand = (min: number, max: number) => Math.random() * (max - min) + min;
const hidden = { clipPath: 'inset(0 0 100% 0)', transform: 'translateX(0)' };

function glitchFrames(): Keyframe[] {
  const frames: Keyframe[] = [hidden];
  const count = Math.floor(rand(3, 6));
  for (let i = 0; i < count; i++) {
    const top = rand(0, 85);
    const height = rand(5, 25);
    frames.push({
      clipPath: `inset(${top}% 0 ${Math.max(0, 100 - top - height)}% 0)`,
      transform: `translateX(${rand(-4, 4).toFixed(1)}px)`,
      easing: 'steps(1, end)',
    });
  }
  frames.push(hidden);
  return frames;
}

type Props = { text: string; className?: string };

export function GlitchText({ text, className = '' }: Props) {
  const layerA = useRef<HTMLSpanElement>(null);
  const layerB = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cleanups: (() => void)[] = [];

    const loop = (el: HTMLElement) => {
      let timer: number;
      let anim: Animation | undefined;
      let stopped = false;

      const run = () => {
        if (stopped) return;
        anim = el.animate(glitchFrames(), { duration: rand(150, 400) });
        anim.onfinish = () => {
          timer = window.setTimeout(run, rand(800, 4000));
        };
      };

      timer = window.setTimeout(run, rand(0, 2000)); // stagger the layers
      cleanups.push(() => {
        stopped = true;
        clearTimeout(timer);
        anim?.cancel();
      });
    };

    [layerA.current, layerB.current].forEach((el) => el && loop(el));
    return () => cleanups.forEach((fn) => fn());
  }, []);

  const layer = 'pointer-events-none absolute inset-0 select-none [clip-path:inset(0_0_100%_0)]';

  return (
    <span className={`relative inline-block ${className}`}>
      {text}
      <span ref={layerA} aria-hidden="true" className={`${layer} text-zinc-700`}>
        {text}
      </span>
      <span ref={layerB} aria-hidden="true" className={`${layer} text-zinc-300`}>
        {text}
      </span>
    </span>
  );
}
