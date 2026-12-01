import { useEffect, useRef } from 'react';

/**
 * Fondo animado "Día del Juicio": diseño original (sin imágenes con derechos de autor).
 * - Capas CSS: cielo de tormenta, rejilla hexagonal, sello de energía girando y relámpagos.
 * - Canvas: chispas verdes y brasas que suben lentamente.
 * Respeta "prefers-reduced-motion": si el usuario pide menos movimiento, no se animan las chispas.
 */
export default function Fondo() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let ancho = 0;
    let alto = 0;
    let particulas = [];
    let animacionId;

    const crearParticula = (desdeAbajo) => {
      const esBrasa = Math.random() < 0.22; // algunas chispas naranjas para dar contraste
      return {
        x: Math.random() * ancho,
        y: desdeAbajo ? alto + Math.random() * 40 : Math.random() * alto,
        radio: Math.random() * 1.8 + 0.4,
        velocidadY: Math.random() * 0.6 + 0.2,
        deriva: (Math.random() - 0.5) * 0.3,
        fase: Math.random() * Math.PI * 2,
        color: esBrasa ? '255, 140, 60' : '60, 255, 150',
        vida: Math.random() * 0.6 + 0.4,
      };
    };

    const ajustarTamano = () => {
      const dpr = window.devicePixelRatio || 1;
      ancho = window.innerWidth;
      alto = window.innerHeight;
      canvas.width = ancho * dpr;
      canvas.height = alto * dpr;
      canvas.style.width = `${ancho}px`;
      canvas.style.height = `${alto}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cantidad = Math.min(140, Math.floor((ancho * alto) / 11000));
      particulas = Array.from({ length: cantidad }, () => crearParticula(false));
    };

    const dibujar = () => {
      ctx.clearRect(0, 0, ancho, alto);
      for (const p of particulas) {
        p.y -= p.velocidadY;
        p.fase += 0.02;
        p.x += p.deriva + Math.sin(p.fase) * 0.25;

        // Las chispas se desvanecen a medida que suben
        const opacidad = Math.max(0, Math.min(1, p.y / alto)) * p.vida;
        const brillo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radio * 6);
        brillo.addColorStop(0, `rgba(${p.color}, ${opacidad})`);
        brillo.addColorStop(1, `rgba(${p.color}, 0)`);
        ctx.fillStyle = brillo;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radio * 6, 0, Math.PI * 2);
        ctx.fill();

        if (p.y < -20) Object.assign(p, crearParticula(true));
      }
      animacionId = requestAnimationFrame(dibujar);
    };

    ajustarTamano();
    window.addEventListener('resize', ajustarTamano);
    if (reducirMovimiento) {
      // Un solo cuadro estático
      dibujar();
      cancelAnimationFrame(animacionId);
    } else {
      dibujar();
    }

    return () => {
      cancelAnimationFrame(animacionId);
      window.removeEventListener('resize', ajustarTamano);
    };
  }, []);

  return (
    <div className="fondo" aria-hidden="true">
      <div className="fondo-cielo" />
      <div className="fondo-nubes" />
      <div className="fondo-sello">
        <div className="sello-anillo sello-anillo--exterior" />
        <div className="sello-anillo sello-anillo--interior" />
        <div className="sello-nucleo" />
      </div>
      <div className="fondo-hex" />
      <div className="fondo-relampago" />
      <canvas ref={canvasRef} className="fondo-chispas" />
      <div className="fondo-vineta" />
    </div>
  );
}
