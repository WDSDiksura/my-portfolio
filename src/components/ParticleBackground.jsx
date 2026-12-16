import React, { useEffect, useRef } from 'react';

// ===================================================================
// Interactive Canvas Background Animation
// - Dark Mode: Deep-space neon particle constellation
// - Light Mode: Flowing aurora waves, luminous bokeh, low-poly facets
//   & crisp interactive geometric network
// Simple and clean code: Uses standard Canvas 2D API (no extra libraries)
// ===================================================================

export default function ParticleBackground({ mode = 'dark' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    const isLight = mode === 'light';

    // Set canvas dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Track mouse position
    const mouse = {
      x: null,
      y: null,
      radius: isLight ? 170 : 120
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Light-mode vibrant aurora bokeh orbs
    const auroraOrbs = isLight
      ? [
          { x: canvas.width * 0.18, y: canvas.height * 0.22, vx: 0.35, vy: 0.22, r: 260, color: '99, 102, 241', alpha: 0.2 },
          { x: canvas.width * 0.82, y: canvas.height * 0.18, vx: -0.3, vy: 0.28, r: 280, color: '6, 182, 212', alpha: 0.2 },
          { x: canvas.width * 0.5, y: canvas.height * 0.65, vx: 0.25, vy: -0.26, r: 300, color: '168, 85, 247', alpha: 0.16 },
          { x: canvas.width * 0.14, y: canvas.height * 0.78, vx: 0.3, vy: -0.2, r: 230, color: '59, 130, 246', alpha: 0.16 },
          { x: canvas.width * 0.86, y: canvas.height * 0.78, vx: -0.24, vy: -0.24, r: 240, color: '244, 63, 94', alpha: 0.12 }
        ]
      : [];

    // Initialize particles array
    const particleCount = Math.min(Math.floor(window.innerWidth / (isLight ? 15 : 18)), isLight ? 75 : 65);
    const particles = [];

    const colors = isLight
      ? ['rgba(79, 70, 229, 0.88)', 'rgba(8, 145, 178, 0.88)', 'rgba(124, 58, 237, 0.85)', 'rgba(37, 99, 235, 0.85)']
      : ['rgba(99, 102, 241, 0.7)', 'rgba(6, 182, 212, 0.7)', 'rgba(168, 85, 247, 0.7)'];

    const haloColors = [
      'rgba(79, 70, 229, 0.2)',
      'rgba(8, 145, 178, 0.2)',
      'rgba(124, 58, 237, 0.18)',
      'rgba(37, 99, 235, 0.18)'
    ];

    for (let i = 0; i < particleCount; i++) {
      const colorIdx = Math.floor(Math.random() * colors.length);
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * (isLight ? 0.75 : 0.7),
        vy: (Math.random() - 0.5) * (isLight ? 0.75 : 0.7),
        radius: isLight ? Math.random() * 2.4 + 1.8 : Math.random() * 2 + 1,
        phase: Math.random() * Math.PI * 2,
        color: colors[colorIdx],
        halo: haloColors[colorIdx]
      });
    }

    let time = 0;

    // Helper: Draw smooth flowing aurora silk wave ribbon (Light Mode)
    const drawSilkWave = (baseY, amplitude, freq, speed, strokeStyle, fillStyle, lineWidth) => {
      ctx.beginPath();
      ctx.moveTo(0, canvas.height);
      for (let x = 0; x <= canvas.width; x += 24) {
        const y =
          baseY +
          Math.sin(x * freq + time * speed) * amplitude +
          Math.cos(x * freq * 0.55 - time * speed * 0.7) * (amplitude * 0.45);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(canvas.width, canvas.height);
      ctx.closePath();
      ctx.fillStyle = fillStyle;
      ctx.fill();

      // Luminous top crest line
      ctx.beginPath();
      for (let x = 0; x <= canvas.width; x += 24) {
        const y =
          baseY +
          Math.sin(x * freq + time * speed) * amplitude +
          Math.cos(x * freq * 0.55 - time * speed * 0.7) * (amplitude * 0.45);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    // Animation render loop
    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (isLight) {
        // 1. Drifting Aurora Bokeh Orbs
        for (let k = 0; k < auroraOrbs.length; k++) {
          const orb = auroraOrbs[k];
          orb.x += orb.vx;
          orb.y += orb.vy;

          if (orb.x < -orb.r * 0.4 || orb.x > canvas.width + orb.r * 0.4) orb.vx *= -1;
          if (orb.y < -orb.r * 0.4 || orb.y > canvas.height + orb.r * 0.4) orb.vy *= -1;

          const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
          grad.addColorStop(0, `rgba(${orb.color}, ${orb.alpha})`);
          grad.addColorStop(0.55, `rgba(${orb.color}, ${orb.alpha * 0.45})`);
          grad.addColorStop(1, `rgba(${orb.color}, 0)`);

          ctx.beginPath();
          ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.shadowBlur = 0;
          ctx.fill();
        }

        // 2. Flowing Silk Wave Ribbons
        const waveGrad1 = ctx.createLinearGradient(0, canvas.height * 0.3, canvas.width, canvas.height);
        waveGrad1.addColorStop(0, 'rgba(99, 102, 241, 0.08)');
        waveGrad1.addColorStop(0.5, 'rgba(6, 182, 212, 0.07)');
        waveGrad1.addColorStop(1, 'rgba(168, 85, 247, 0.05)');
        drawSilkWave(canvas.height * 0.58, 42, 0.0032, 1.1, 'rgba(99, 102, 241, 0.22)', waveGrad1, 1.6);

        const waveGrad2 = ctx.createLinearGradient(0, canvas.height * 0.5, canvas.width, canvas.height);
        waveGrad2.addColorStop(0, 'rgba(6, 182, 212, 0.07)');
        waveGrad2.addColorStop(1, 'rgba(99, 102, 241, 0.06)');
        drawSilkWave(canvas.height * 0.74, 34, 0.004, -0.9, 'rgba(8, 145, 178, 0.24)', waveGrad2, 1.5);

        // 3. Interactive Mouse Spotlight & Pulse Ring
        if (mouse.x !== null && mouse.y !== null) {
          const cursorGrad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, mouse.radius);
          cursorGrad.addColorStop(0, 'rgba(79, 70, 229, 0.16)');
          cursorGrad.addColorStop(0.5, 'rgba(6, 182, 212, 0.08)');
          cursorGrad.addColorStop(1, 'rgba(6, 182, 212, 0)');
          ctx.beginPath();
          ctx.arc(mouse.x, mouse.y, mouse.radius, 0, Math.PI * 2);
          ctx.fillStyle = cursorGrad;
          ctx.fill();

          const pulseRadius = 22 + ((time * 35) % 45);
          const pulseAlpha = 0.28 * (1 - (pulseRadius - 22) / 45);
          ctx.beginPath();
          ctx.arc(mouse.x, mouse.y, pulseRadius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(79, 70, 229, ${pulseAlpha})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      }

      const maxLinkDist = isLight ? 145 : 110;

      // Update positions first
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      }

      // Draw connections, low-poly light facets & nodes
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxLinkDist) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = isLight
              ? `rgba(79, 70, 229, ${0.34 * (1 - distance / maxLinkDist)})`
              : `rgba(99, 102, 241, ${0.18 * (1 - distance / maxLinkDist)})`;
            ctx.lineWidth = isLight ? 1.2 : 0.8;
            ctx.shadowBlur = 0;
            ctx.stroke();

            // Light Mode: Subtle geometric low-poly facet triangles
            if (isLight && j + 1 < particles.length) {
              const p3 = particles[j + 1];
              const d13 = Math.hypot(p.x - p3.x, p.y - p3.y);
              const d23 = Math.hypot(p2.x - p3.x, p2.y - p3.y);
              if (d13 < maxLinkDist && d23 < maxLinkDist) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.lineTo(p3.x, p3.y);
                ctx.closePath();
                ctx.fillStyle = 'rgba(79, 70, 229, 0.04)';
                ctx.fill();
              }
            }
          }
        }

        // Connect particle with mouse cursor when nearby
        if (mouse.x !== null && mouse.y !== null) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const mDist = Math.sqrt(mdx * mdx + mdy * mdy);

          if (mDist < mouse.radius) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = isLight
              ? `rgba(8, 145, 178, ${0.55 * (1 - mDist / mouse.radius)})`
              : `rgba(6, 182, 212, ${0.35 * (1 - mDist / mouse.radius)})`;
            ctx.lineWidth = isLight ? 1.6 : 1.2;
            ctx.stroke();
          }
        }

        // Light mode breathing halo ring
        if (isLight) {
          const haloPulse = 3.5 + Math.sin(time * 2 + p.phase) * 1.4;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius + haloPulse, 0, Math.PI * 2);
          ctx.fillStyle = p.halo;
          ctx.shadowBlur = 0;
          ctx.fill();
        }

        // Draw particle dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = isLight ? 0 : 10;
        ctx.shadowColor = p.color;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Clean up event listeners on unmount
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      className="particle-canvas"
      aria-hidden="true"
    />
  );
}
