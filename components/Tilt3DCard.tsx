'use client';

import React, {useEffect, useRef} from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';

const GYRO_EVENT_NAME = 'wedding:gyro-enabled';

interface DeviceOrientationEventWithPermission {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

let gyroPermissionResolved = false;

/**
 * Call directly inside a user tap/click handler (e.g. opening the wedding envelope)
 * to unlock DeviceOrientationEvent on iOS 13+ Safari without blocking the interaction.
 */
export async function requestDeviceOrientationPermission(): Promise<void> {
  if (typeof window === 'undefined' || typeof DeviceOrientationEvent === 'undefined') {
    return;
  }

  const ctor = DeviceOrientationEvent as unknown as DeviceOrientationEventWithPermission;
  if (typeof ctor.requestPermission === 'function') {
    try {
      const result = await ctor.requestPermission();
      if (result === 'granted') {
        gyroPermissionResolved = true;
        window.dispatchEvent(new Event(GYRO_EVENT_NAME));
      }
    } catch {
      // Ignore permission rejection or unsupported environments
    }
  } else {
    gyroPermissionResolved = true;
    window.dispatchEvent(new Event(GYRO_EVENT_NAME));
  }
}

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  style?: React.CSSProperties;
  maxTilt?: number;
  perspective?: number;
  foilColor?: string;
  showGlare?: boolean;
  glareBorderRadius?: string;
  preserve3d?: boolean;
  disabled?: boolean;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  innerClassName = '',
  style,
  maxTilt = 6,
  perspective = 1100,
  foilColor = '#D4AF37',
  showGlare = true,
  glareBorderRadius = '1rem',
  preserve3d = false,
  disabled = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, {margin: '60px 0px 60px 0px'});
  const baselineRef = useRef<{beta: number; gamma: number} | null>(null);
  const rafRef = useRef<number | null>(null);
  const isPointerActiveRef = useRef(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springX = useSpring(rawX, {stiffness: 170, damping: 24, mass: 0.6});
  const springY = useSpring(rawY, {stiffness: 170, damping: 24, mass: 0.6});

  const rotateX = useTransform(springY, [-1, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(springX, [-1, 1], [-maxTilt, maxTilt]);
  const glareX = useTransform(springX, [-1, 1], ['-35%', '35%']);
  const glareY = useTransform(springY, [-1, 1], ['-35%', '35%']);

  // Reset tilt smoothly when disabled
  useEffect(() => {
    if (disabled) {
      rawX.set(0);
      rawY.set(0);
    }
  }, [disabled, rawX, rawY]);

  // Passive rAF-throttled gyroscope listener when card is visible in viewport
  useEffect(() => {
    if (typeof window === 'undefined' || disabled || !isInView) {
      return;
    }

    if (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let listenerAttached = false;

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (isPointerActiveRef.current) return;
      if (e.beta === null || e.gamma === null) return;

      const beta = e.beta;
      const gamma = e.gamma;

      if (!baselineRef.current) {
        baselineRef.current = {beta, gamma};
        return;
      }

      // Gently adapt baseline to natural phone holding posture
      baselineRef.current.beta += (beta - baselineRef.current.beta) * 0.025;
      baselineRef.current.gamma += (gamma - baselineRef.current.gamma) * 0.025;

      const nx = clamp((gamma - baselineRef.current.gamma) / 18, -1, 1);
      const ny = clamp((beta - baselineRef.current.beta) / 18, -1, 1);

      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        rawX.set(nx);
        rawY.set(ny);
      });
    };

    const attachGyro = () => {
      if (listenerAttached || typeof DeviceOrientationEvent === 'undefined') return;
      const ctor = DeviceOrientationEvent as unknown as DeviceOrientationEventWithPermission;
      if (typeof ctor.requestPermission === 'function' && !gyroPermissionResolved) {
        return;
      }
      window.addEventListener('deviceorientation', handleOrientation, {passive: true});
      listenerAttached = true;
    };

    attachGyro();
    window.addEventListener(GYRO_EVENT_NAME, attachGyro);

    return () => {
      window.removeEventListener(GYRO_EVENT_NAME, attachGyro);
      if (listenerAttached) {
        window.removeEventListener('deviceorientation', handleOrientation);
      }
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      baselineRef.current = null;
    };
  }, [disabled, isInView, rawX, rawY]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || !containerRef.current) return;
    isPointerActiveRef.current = true;
    const rect = containerRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const factor = e.pointerType === 'touch' ? 0.65 : 1;
    const nx = clamp(((e.clientX - rect.left) / rect.width - 0.5) * 2 * factor, -1, 1);
    const ny = clamp(((e.clientY - rect.top) / rect.height - 0.5) * 2 * factor, -1, 1);

    rawX.set(nx);
    rawY.set(ny);
  };

  const resetPointer = () => {
    isPointerActiveRef.current = false;
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      onPointerUp={resetPointer}
      onPointerCancel={resetPointer}
      style={{perspective: `${perspective}px`}}
      className={`touch-pan-y ${className}`}
    >
      <motion.div
        style={{
          rotateX: disabled ? 0 : rotateX,
          rotateY: disabled ? 0 : rotateY,
          transformStyle: preserve3d ? 'preserve-3d' : undefined,
          ...style,
        }}
        className={`relative will-change-transform ${innerClassName}`}
      >
        {children}

        {showGlare && !disabled && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden z-20"
            style={{
              borderRadius: glareBorderRadius,
              transform: preserve3d ? 'translateZ(1px)' : undefined,
            }}
          >
            <motion.div
              style={{
                x: glareX,
                y: glareY,
                background: `radial-gradient(circle at 50% 50%, rgba(255, 245, 210, 0.34) 0%, ${foilColor}22 32%, transparent 68%)`,
              }}
              className="absolute -inset-1/2 pointer-events-none"
            />
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Tilt3DCard;
