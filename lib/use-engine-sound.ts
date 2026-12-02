import { useEffect } from 'react';

/** Plays a low synthesized engine tone while enabled. Starts only after a user gesture. */
export function useEngineSound(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    const AudioContextClass =
      window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();

    oscillator.type = 'sawtooth';
    oscillator.frequency.value = 42;
    filter.type = 'lowpass';
    filter.frequency.value = 380;
    gain.gain.value = 0.035;

    oscillator.connect(filter).connect(gain).connect(context.destination);
    oscillator.start();

    return () => {
      oscillator.stop();
      void context.close();
    };
  }, [enabled]);
}
