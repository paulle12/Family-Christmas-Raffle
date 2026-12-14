import { useRef, useState } from 'react';

export default function useSound() {
  const [sound, setSound] = useState(true);
  const audio = useRef(null);
  function tone(frequency = 660) {
    if (!sound) return;
    try {
      const context = audio.current ??= new (window.AudioContext || window.webkitAudioContext)();
      context.resume().catch(() => {});
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.07, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.22);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.23);
    } catch { /* Audio is optional. */ }
  }
  return { sound, toggleSound: () => setSound(value => !value), tone };
}
