let audioContext: AudioContext | null = null;

export function initializeAudio() {
  try {
    if (!audioContext || audioContext.state === "closed") {
      audioContext = new AudioContext();
    }

    if (audioContext.state === "suspended") {
      void audioContext.resume().catch(() => {});
    }
  } catch {
    // Audio is unavailable in this browser.
  }
}

export function playTick() {
  if (!audioContext || audioContext.state !== "running") {
    return;
  }

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  const now = audioContext.currentTime;

  oscillator.type = "triangle";

  oscillator.frequency.setValueAtTime(800, now);

  oscillator.frequency.exponentialRampToValueAtTime(
    300,
    now + 0.025
  );

  gain.gain.setValueAtTime(0.08, now);

  gain.gain.exponentialRampToValueAtTime(
    0.001,
    now + 0.035
  );

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.onended = () => {
    oscillator.disconnect();
    gain.disconnect();
  };

  oscillator.start(now);
  oscillator.stop(now + 0.04);
}