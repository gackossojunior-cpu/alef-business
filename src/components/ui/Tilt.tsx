import type { PointerEvent, ReactNode } from 'react';

export function Tilt({ children }: { children: ReactNode }) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    e.currentTarget.style.setProperty('--rx', `${-y * 30}deg`);
    e.currentTarget.style.setProperty('--ry', `${x * 30}deg`);
  };

  const reset = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.removeProperty('--rx');
    e.currentTarget.style.removeProperty('--ry');
  };

  return (
    <div onPointerMove={move} onPointerLeave={reset} className="mx-auto w-fit [perspective:900px]">
      <div className="[transform-style:preserve-3d] motion-safe:transition-transform motion-safe:duration-200 motion-safe:[transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))]">
        {children}
      </div>
    </div>
  );
}