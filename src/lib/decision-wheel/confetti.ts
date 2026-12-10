import confetti from "canvas-confetti";

export function celebrateWinner() {
  void confetti({
    particleCount: 100,
    spread: 75,
    startVelocity: 30,
    gravity: 0.9,
    scalar: 0.85,
    ticks: 180,
    origin: {
      x: 0.5,
      y: 0.6,
    },
    colors: [
      "#7185B5",
      "#A47C99",
      "#648E82",
      "#B39A72",
      "#8C80B5",
      "#AD777A",
      "#608FA9",
      "#87976A",
    ],
    disableForReducedMotion: true,
    zIndex: 100,
  });
}