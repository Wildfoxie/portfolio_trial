/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BG_WORDS } from '../data';

interface BgWordState {
  text: string;
  left: number;
  top: number;
  size: number;
  weight: number;
  opacity: number;
  rotation: number;
  isSerif: boolean;
  driftX: number;
  driftY: number;
  periodX: number;
  periodY: number;
  phaseX: number;
  phaseY: number;
}

export default function BgDoodles() {
  const [items, setItems] = useState<BgWordState[]>([]);

  useEffect(() => {
    // We can use a grid layout with noise (column & row indexes) to ensure words NEVER overlap
    const cols = 5;
    const rows = 6;
    const tempItems: BgWordState[] = [];

    let wordIdx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (wordIdx >= BG_WORDS.length) break;
        const info = BG_WORDS[wordIdx];

        // Grid cell base positions plus some randomized offsets to avoid grid stiffness
        const baseLeft = (c / cols) * 100 + 3; // 3% to 83%
        const baseTop = (r / rows) * 100 + 4;  // 4% to 87%

        // Seeded random noise offsets (not exceeding cell size)
        const randXStr = Math.sin(wordIdx * 11.2);
        const randYStr = Math.cos(wordIdx * 14.5);
        const offsetX = randXStr * (80 / cols); // scale noise
        const offsetY = randYStr * (80 / rows); // scale noise

        const finalLeft = Math.max(2, Math.min(88, baseLeft + offsetX));
        const finalTop = Math.max(2, Math.min(94, baseTop + offsetY));

        // Multiples of 90 only for background word doodles
        const rotOptions = [0, 90, 180, 270, -90];
        const rotHash = Math.abs(Math.floor(Math.sin(wordIdx * 4.3) * 10));
        const rot = rotOptions[rotHash % rotOptions.length];
        const isSerif = info.weight >= 500;

        tempItems.push({
          text: info.w,
          left: finalLeft,
          top: finalTop,
          size: info.size * 0.85, // slightly scale down for background
          weight: info.weight,
          opacity: info.opacity * 0.9,
          rotation: rot,
          isSerif,
          driftX: 8 + Math.abs(Math.sin(wordIdx * 2.1)) * 12, // 8-20px
          driftY: 8 + Math.abs(Math.cos(wordIdx * 3.3)) * 12, // 8-20px
          periodX: 7000 + Math.abs(Math.sin(wordIdx)) * 10000, // 7s to 17s
          periodY: 8000 + Math.abs(Math.cos(wordIdx)) * 10000, // 8s to 18s
          phaseX: Math.sin(wordIdx * 1.5) * Math.PI,
          phaseY: Math.cos(wordIdx * 2.5) * Math.PI
        });

        wordIdx++;
      }
    }

    setItems(tempItems);
  }, []);

  // Update animated states using requestAnimationFrame for super lightweight CPU usage
  const [time, setTime] = useState(0);

  useEffect(() => {
    let animId: number;
    const tick = (timestamp: number) => {
      setTime(timestamp);
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none" aria-hidden="true">
      {items.map((it, idx) => {
        // compute micro offsets
        const dx = Math.sin((time / it.periodX) * Math.PI * 2 + it.phaseX) * it.driftX;
        const dy = Math.cos((time / it.periodY) * Math.PI * 2 + it.phaseY) * it.driftY;

        return (
          <span
            key={idx}
            className="absolute transition-colors duration-500 font-sans"
            style={{
              left: `${it.left}%`,
              top: `${it.top}%`,
              fontSize: `${it.size}rem`,
              fontWeight: it.weight,
              opacity: it.opacity,
              fontFamily: it.isSerif ? "'Instrument Serif', serif" : "'Plus Jakarta Sans', sans-serif",
              letterSpacing: it.weight < 400 ? '0.04em' : 'initial',
              transform: `rotate(${it.rotation}deg) translate(${dx}px, ${dy}px)`,
              color: 'var(--text)',
              willChange: 'transform',
            }}
          >
            {it.text}
          </span>
        );
      })}
    </div>
  );
}
