import React, { useEffect, useRef } from 'react';

const Snowfall = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width, height, flakes = [];
    let animationFrameId;

    // Configuration for realism
    const COUNT = 150;
    const WIND_STRENGTH = 0.5;

    const initSnow = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      flakes = [];

      for (let i = 0; i < COUNT; i++) {
        // Deep realism: Assigning depth (z-axis simulation)
        const depth = Math.random(); // 0 is far away, 1 is close to camera
        flakes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          // Closer flakes are larger (up to 5px)
          radius: depth * 4 + 0.5, 
          // Closer flakes move faster (Parallax effect)
          speed: depth * 2 + 0.5, 
          // Further flakes are more transparent
          opacity: depth * 0.7 + 0.1,
          // Random horizontal sway frequency
          sway: Math.random() * 0.02,
          offset: Math.random() * Math.PI * 2,
          // Randomly decide if it's a flake or a soft ball
          isFlake: Math.random() > 0.8,
          blur: (1 - depth) * 2 // Further flakes are slightly blurrier///
        });
      }
    };

    const drawFlake = (x, y, radius, opacity) => {
      ctx.beginPath();
      ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
      ctx.lineWidth = radius * 0.3;
      for (let i = 0; i < 6; i++) {
        ctx.moveTo(x, y);
        const angle = (i * 60) * (Math.PI / 180);
        const tx = x + Math.cos(angle) * radius * 1.5;
        const ty = y + Math.sin(angle) * radius * 1.5;
        ctx.lineTo(tx, ty);
      }
      ctx.stroke();
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      flakes.forEach(f => {
        // Apply wind and sway
        f.x += Math.sin(f.offset) * 0.5 + WIND_STRENGTH;
        f.y += f.speed;
        f.offset += f.sway;

        // Draw the particle
        if (f.isFlake) {
          drawFlake(f.x, f.y, f.radius, f.opacity);
        } else {
          ctx.beginPath();
          ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
          // Add a subtle radial gradient for "soft" snowballs
          const gradient = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
          gradient.addColorStop(0, `rgba(255, 255, 255, ${f.opacity})`);
          gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = gradient;
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        // Seamless wrap-around
        if (f.y > height + 10) {
          f.y = -10;
          f.x = Math.random() * width;
        }
        if (f.x > width + 10) f.x = -10;
        else if (f.x < -10) f.x = width + 10;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    initSnow();
    animate();
    
    window.addEventListener('resize', initSnow);
    return () => {
      window.removeEventListener('resize', initSnow);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        pointerEvents: 'none', 
        zIndex: 1000, 
        // Applying a global composite operation vibe via style
        mixBlendMode: 'screen' 
      }} 
    />
  );
};

export default Snowfall;