"use client";

import { useEffect, useMemo } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function ParticlesBackground({ darkMode }: { darkMode: boolean }) {
  // Charger le moteur une seule fois
  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    });
  }, []);

  // Palette romantique ✨
  const lightPalette = {
    background: "#fffafc", // rose pâle très doux
    particle: ["#eab676", "#ffafcc", "#ffc8dd", "#ffb6b9"], // tons chauds et tendres
    link: "#eab676",
  };

  const darkPalette = {
    background: "#0d1117", // fond nuit élégante
    particle: ["#E3B23C", "#ffb6b9", "#fcd5ce", "#f7c59f"], // doré + rose clair
    link: "#E3B23C",
  };

  const palette = darkMode ? darkPalette : lightPalette;

  // Configuration romantique
  const options = useMemo(
    () => ({
      background: {
        color: { value: palette.background },
      },
      particles: {
        color: { value: palette.particle },
        links: {
          enable: true,
          color: palette.link,
          distance: 130,
          opacity: 0.4,
          width: 1,
        },
        move: {
          enable: true,
          speed: 1.6,
        
        
        },
        number: {
          value: 70,
          density: { enable: true, area: 800 },
        },
        opacity: { value: 0.6 },
        size: { value: { min: 1, max: 3 } },
        shape: { type: "circle" },
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: "repulse" },
          onClick: { enable: true, mode: "push" },
        },
        modes: {
          repulse: { distance: 100, duration: 0.4 },
          push: { quantity: 3 },
        },
      },
      fullScreen: { enable: true, zIndex: -1 },
    }),
    [darkMode]
  );

  return <Particles id="tsparticles" options={options} />;
}
