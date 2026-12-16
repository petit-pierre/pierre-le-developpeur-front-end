import { useEffect, useState } from "react";

function checkHardwareCapabilities() {
  // const isFirefox = /Firefox\/|FxiOS\//i.test(navigator.userAgent);
  // const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  // if (isMobile && !isFirefox) {
  //   return false;
  // }

  // 1. Accessibilité : respecter le choix utilisateur (RGAA / OS)
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }

  // 2. Mode économie de données
  if (navigator.connection?.saveData) {
    return false;
  }

  // 3. Nombre de cœurs CPU logiques (ex: < 4 cœurs = machine modeste)
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
    return false;
  }

  // 4. RAM disponible (Chrome/Edge uniquement, en Go)
  if (navigator.deviceMemory && navigator.deviceMemory < 4) {
    return false;
  }

  return true;
}

export function useCanRunSnow(minFps = 45) {
  const [canRun, setCanRun] = useState(() => checkHardwareCapabilities());

  useEffect(() => {
    if (!canRun) return;

    let frameCount = 0;
    let startTime = performance.now();
    let rafId;

    // On laisse 1 seconde de chauffe, puis on mesure les FPS réels sur 1 seconde
    const measure = (now) => {
      frameCount++;
      const elapsed = now - startTime;

      if (elapsed >= 1000) {
        const fps = (frameCount * 1000) / elapsed;
        if (fps < minFps) {
          setCanRun(false); // Ça rame -> on démonte le composant
        }
        return; // Test terminé, on ne consomme plus rien
      }

      rafId = requestAnimationFrame(measure);
    };

    const timeoutId = setTimeout(() => {
      startTime = performance.now();
      rafId = requestAnimationFrame(measure);
    }, 1000);

    return () => {
      clearTimeout(timeoutId);
      cancelAnimationFrame(rafId);
    };
  }, [canRun, minFps]);

  return canRun;
}
