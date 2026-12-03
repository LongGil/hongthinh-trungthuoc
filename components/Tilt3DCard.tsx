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

let gyroEventsFlowing = false;
let gyroPermissionAttempted = false;
let pendingPermissionPromise: Promise<boolean> | null = null;

export function needsIosGyroPermission(): boolean {
  if (typeof window === 'undefined' || typeof DeviceOrientationEvent === 'undefined') {
    return false;
  }
  const ctor = DeviceOrientationEvent as unknown as DeviceOrientationEventWithPermission;
  return (
    typeof ctor.requestPermission === 'function' &&
    !gyroEventsFlowing &&
    !gyroPermissionAttempted
  );
}

export function subscribeGyroStatus(callback: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }
  window.addEventListener(GYRO_EVENT_NAME, callback);
  return () => {
    window.removeEventListener(GYRO_EVENT_NAME, callback);
  };
}

export function getGyroSnapshot(): string {
  return `${gyroEventsFlowing}:${gyroPermissionAttempted}`;
}

/**
 * Call directly inside a user tap/click handler to unlock DeviceOrientationEvent
 * on iOS 13+ Safari/WebView without calling requestPermission() twice simultaneously.
 */
export function requestDeviceOrientationPermission(): Promise<boolean> {
  if (typeof window === 'undefined' || typeof DeviceOrientationEvent === 'undefined') {
    return Promise.resolve(false);
  }

  if (pendingPermissionPromise) {
    return pendingPermissionPromise;
  }

  const ctor = DeviceOrientationEvent as unknown as DeviceOrientationEventWithPermission;
  if (typeof ctor.requestPermission === 'function') {
    gyroPermissionAttempted = true;
    window.dispatchEvent(new Event(GYRO_EVENT_NAME));

    pendingPermissionPromise = (async () => {
      try {
        const result = await ctor.requestPermission!();
        window.dispatchEvent(new Event(GYRO_EVENT_NAME));
        return result === 'granted';
      } catch {
        window.dispatchEvent(new Event(GYRO_EVENT_NAME));
        return false;
      } finally {
        pendingPermissionPromise = null;
      }
    })();

    return pendingPermissionPromise;
  }

  gyroPermissionAttempted = true;
  window.dispatchEvent(new Event(GYRO_EVENT_NAME));
  return Promise.resolve(true);
}

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  style?: React.CSSProperties;
  maxTilt?: number;
  perspective?: number;
  preserve3d?: boolean;
  disabled?: boolean;
  alwaysActive?: boolean;
  idleFloat?: boolean;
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
  preserve3d = false,
  disabled = false,
  alwaysActive = false,
  idleFloat = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, {margin: '60px 0px 60px 0px'});
  const baselineRef = useRef<{beta: number; gamma: number} | null>(null);
  const rafRef = useRef<number | null>(null);
  const idleRafRef = useRef<number | null>(null);
  const isPointerActiveRef = useRef(false);
  const isTouchDownRef = useRef(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springX = useSpring(rawX, {stiffness: 170, damping: 24, mass: 0.6});
  const springY = useSpring(rawY, {stiffness: 170, damping: 24, mass: 0.6});

  const rotateX = useTransform(springY, [-1, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(springX, [-1, 1], [-maxTilt, maxTilt]);

  const isActive = !disabled && (alwaysActive || isInView);

  // Reset tilt smoothly when disabled
  useEffect(() => {
    if (disabled) {
      rawX.set(0);
      rawY.set(0);
    }
  }, [disabled, rawX, rawY]);

  // Passive rAF-throttled gyroscope listener + WebKit re-attach + first-tap unlock
  useEffect(() => {
    if (typeof window === 'undefined' || !isActive) {
      return;
    }

    if (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (isPointerActiveRef.current) return;
      if (e.beta === null || e.gamma === null) return;

      if (!gyroEventsFlowing) {
        gyroEventsFlowing = true;
        window.dispatchEvent(new Event(GYRO_EVENT_NAME));
      }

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

    const reattachGyro = () => {
      if (typeof DeviceOrientationEvent === 'undefined') return;
      window.removeEventListener('deviceorientation', handleOrientation);
      window.addEventListener('deviceorientation', handleOrientation, {passive: true});
      baselineRef.current = null;
    };

    // Attach immediately (works at 0ms on Android and already-authorized iOS sessions)
    window.addEventListener('deviceorientation', handleOrientation, {passive: true});
    window.addEventListener(GYRO_EVENT_NAME, reattachGyro);

    // Unlock iOS motion right on the user's first tap anywhere on screen
    const handleFirstTapUnlock = () => {
      void requestDeviceOrientationPermission();
    };
    const listeningForFirstTap = needsIosGyroPermission();
    if (listeningForFirstTap) {
      window.addEventListener('click', handleFirstTapUnlock, {capture: true, once: true});
    }

    // Gentle 3D float while waiting for hardware gyroscope on iOS before first tap
    let idleStopped = false;
    const runIdleFloat = (t: number) => {
      if (idleStopped || !idleFloat || !isActive) return;
      if (!gyroEventsFlowing && !isPointerActiveRef.current) {
        rawX.set(Math.sin(t / 1600) * 0.25);
        rawY.set(Math.cos(t / 2100) * 0.2);
      }
      idleRafRef.current = window.requestAnimationFrame(runIdleFloat);
    };

    if (idleFloat && !gyroEventsFlowing) {
      idleRafRef.current = window.requestAnimationFrame(runIdleFloat);
    }

    return () => {
      idleStopped = true;
      window.removeEventListener('deviceorientation', handleOrientation);
      window.removeEventListener(GYRO_EVENT_NAME, reattachGyro);
      if (listeningForFirstTap) {
        window.removeEventListener('click', handleFirstTapUnlock, {capture: true});
      }
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (idleRafRef.current !== null) {
        window.cancelAnimationFrame(idleRafRef.current);
        idleRafRef.current = null;
      }
      baselineRef.current = null;
    };
  }, [idleFloat, isActive, rawX, rawY]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (e.pointerType === 'touch') {
      isTouchDownRef.current = true;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || !containerRef.current) return;

    if (e.pointerType === 'touch' && !isTouchDownRef.current) {
      return;
    }

    if (
      e.pointerType === 'mouse' &&
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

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
    isTouchDownRef.current = false;
    isPointerActiveRef.current = false;
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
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
      </motion.div>
    </div>
  );
};

export default Tilt3DCard;
