/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from 'react';

export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouseCoords = useRef({ x: 0, y: 0 });
  const ringCoords = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Only enable custom cursor for devices that support accurate hover/pointer inputs
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (mediaQuery.matches) {
      setEnabled(true);
    }

    const onMouseMove = (e: MouseEvent) => {
      mouseCoords.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0)`;
      }
    };

    window.addEventListener('mousemove', onMouseMove);

    // Ring trailing animation
    let animId: number;
    const animateRing = () => {
      const rx = ringCoords.current.x + (mouseCoords.current.x - ringCoords.current.x) * 0.12;
      const ry = ringCoords.current.y + (mouseCoords.current.y - ringCoords.current.y) * 0.12;
      ringCoords.current = { x: rx, y: ry };

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx - 16}px, ${ry - 16}px, 0)`;
      }
      animId = requestAnimationFrame(animateRing);
    };

    animId = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Tiny solid cursor center dot */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{
          backgroundColor: 'var(--accent)',
          willChange: 'transform',
        }}
      />
      {/* Outer lazy matching ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border pointer-events-none z-[9998] mix-blend-difference transition-all duration-150"
        style={{
          borderColor: 'rgba(32,145,145,0.4)',
          willChange: 'transform',
        }}
      />
    </>
  );
}
