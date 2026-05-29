'use client';

import confetti from 'canvas-confetti';

const PALETTE = ['#C8A24A', '#D9B968', '#F5F1E8', '#7BA05B'];

type Origin = { x: number; y: number };

function classic(origin: Origin) {
  confetti({
    particleCount: 28,
    spread: 60,
    startVelocity: 28,
    gravity: 0.9,
    ticks: 80,
    scalar: 0.85,
    colors: PALETTE,
    origin,
    disableForReducedMotion: true,
  });
}

function stars(origin: Origin) {
  confetti({
    particleCount: 22,
    spread: 110,
    startVelocity: 30,
    gravity: 0.7,
    ticks: 100,
    scalar: 1.1,
    shapes: ['star'],
    colors: ['#C8A24A', '#D9B968', '#F5F1E8'],
    origin,
    disableForReducedMotion: true,
  });
}

function fountain(origin: Origin) {
  confetti({
    particleCount: 45,
    spread: 30,
    startVelocity: 50,
    gravity: 1.1,
    ticks: 110,
    scalar: 0.8,
    angle: 90,
    colors: PALETTE,
    origin,
    disableForReducedMotion: true,
  });
}

function sideCannons(origin: Origin) {
  const shared = {
    particleCount: 18,
    spread: 55,
    startVelocity: 35,
    gravity: 0.9,
    ticks: 90,
    scalar: 0.9,
    colors: PALETTE,
    origin,
    disableForReducedMotion: true,
  } as const;
  confetti({ ...shared, angle: 60 });
  confetti({ ...shared, angle: 120 });
}

const EFFECTS = [classic, stars, fountain, sideCannons] as const;

export function burst(e: { clientX: number; clientY: number }) {
  if (typeof window === 'undefined') return;
  const origin = {
    x: e.clientX / window.innerWidth,
    y: e.clientY / window.innerHeight,
  };
  const effect = EFFECTS[Math.floor(Math.random() * EFFECTS.length)];
  effect(origin);
}
