export const INTRO_DURATION = 5.6;
export const DRIFT_START = 2.6;
export const STOP_START = 4.0;
export const STOP_END = 5.4;

const START_Z = -48;
const DRIFT_START_Z = -8;
const DRIFT_END_Z = -2.2;
const STOP_YAW = 0.12;

export type CarPose = { x: number; z: number; yaw: number };

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const lerp = (from: number, to: number, progress: number) => from + (to - from) * progress;
const easeIn = (progress: number) => progress * progress * progress;
const easeOut = (progress: number) => 1 - Math.pow(1 - progress, 3);

export function getIntroPose(time: number): CarPose {
  if (time < DRIFT_START) {
    const progress = easeIn(clamp01(time / DRIFT_START));
    return { x: 0, z: lerp(START_Z, DRIFT_START_Z, progress), yaw: 0 };
  }

  if (time < STOP_START) {
    const progress = clamp01((time - DRIFT_START) / (STOP_START - DRIFT_START));
    return {
      x: Math.sin(progress * Math.PI) * 0.9,
      z: lerp(DRIFT_START_Z, DRIFT_END_Z, easeOut(progress)),
      yaw: Math.sin(progress * Math.PI * 2) * 0.45,
    };
  }

  if (time < STOP_END) {
    const progress = easeOut(clamp01((time - STOP_START) / (STOP_END - STOP_START)));
    return { x: 0, z: lerp(DRIFT_END_Z, 0, progress), yaw: lerp(0, STOP_YAW, progress) };
  }

  return { x: 0, z: 0, yaw: STOP_YAW };
}

export function isDriftPhase(time: number): boolean {
  return time >= DRIFT_START && time < STOP_END;
}
