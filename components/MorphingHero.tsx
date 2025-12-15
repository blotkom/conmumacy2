import React, { useEffect, useRef } from 'react';

interface MorphingHeroProps {
  shape: 'sphere' | 'cube' | 'helix';
}

export const MorphingHero: React.FC<MorphingHeroProps> = ({ shape }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Configuration
  const particleCount = 800; // High density for premium look
  const connectionDistance = 60;
  const rotationSpeed = 0.003;
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;
    let animationFrameId: number;
    let mouse = { x: 0, y: 0, isActive: false };

    // 3D Math Helpers
    interface Point3D { x: number; y: number; z: number; }
    
    // Global Rotation
    let angleY = 0;
    let angleX = 0;

    class Particle {
      x: number = 0; y: number = 0; z: number = 0; // Current Pos
      tx: number = 0; ty: number = 0; tz: number = 0; // Target Pos
      vx: number = 0; vy: number = 0; vz: number = 0; // Velocity
      size: number;

      constructor() {
        this.setRandomPosition();
        this.size = Math.random() * 1.5 + 0.5;
      }

      setRandomPosition() {
        this.x = (Math.random() - 0.5) * width;
        this.y = (Math.random() - 0.5) * height;
        this.z = (Math.random() - 0.5) * width;
      }

      // Physics based morphing
      update() {
        const ease = 0.05; // Elasticity
        
        // Move towards target
        this.x += (this.tx - this.x) * ease;
        this.y += (this.ty - this.y) * ease;
        this.z += (this.tz - this.z) * ease;
      }

      project(centerX: number, centerY: number): { x: number, y: number, scale: number } {
        // Rotate around Y
        const cosY = Math.cos(angleY);
        const sinY = Math.sin(angleY);
        const x1 = this.x * cosY - this.z * sinY;
        const z1 = this.z * cosY + this.x * sinY;

        // Rotate around X
        const cosX = Math.cos(angleX);
        const sinX = Math.sin(angleX);
        const y2 = this.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + this.y * sinX;

        const fov = 800;
        const scale = fov / (fov + z2);
        
        return {
          x: x1 * scale + centerX,
          y: y2 * scale + centerY,
          scale: scale
        };
      }
    }

    // Initialize Particles
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Shape Generators
    const setShape = (type: 'sphere' | 'cube' | 'helix') => {
      const radius = Math.min(width, height) * 0.25;

      for (let i = 0; i < particleCount; i++) {
        const p = particles[i];
        
        if (type === 'sphere') {
          // Neural Sphere (Consultancy/AI)
          const phi = Math.acos(-1 + (2 * i) / particleCount);
          const theta = Math.sqrt(particleCount * Math.PI) * phi;
          p.tx = radius * Math.cos(theta) * Math.sin(phi);
          p.ty = radius * Math.sin(theta) * Math.sin(phi);
          p.tz = radius * Math.cos(phi);
        } 
        else if (type === 'cube') {
          // Structured Chip (Hardware)
          const side = radius * 1.5;
          const half = side / 2;
          p.tx = (Math.random() - 0.5) * side;
          p.ty = (Math.random() - 0.5) * side;
          p.tz = (Math.random() - 0.5) * side;
          
          const quantize = (val: number) => Math.round(val / 40) * 40;
          p.tx = quantize(p.tx);
          p.ty = quantize(p.ty);
          p.tz = quantize(p.tz);
        } 
        else if (type === 'helix') {
          // Spiral (Education/Growth)
          const t = i * 0.1;
          const r = radius * 0.8;
          p.tx = r * Math.cos(t);
          p.tz = r * Math.sin(t);
          p.ty = (i - particleCount/2) * 1.5;
        }
      }
    };

    // Initial shape
    setShape(shape);

    // Watch for prop changes
    const updateShape = () => setShape(shape);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      const centerX = width / 2;
      const centerY = height / 2;
      
      // Interaction Rotation override
      if (mouse.isActive) {
        angleY += (mouse.x - centerX) * 0.0001;
        angleX += (mouse.y - centerY) * 0.0001;
      } else {
        angleY += rotationSpeed;
        angleX = Math.sin(Date.now() * 0.001) * 0.1; 
      }

      // Update and Project
      const projectedPoints: {x: number, y: number, z: number, p: Particle}[] = [];

      particles.forEach(p => {
        p.update();
        const pos = p.project(centerX, centerY);
        if (pos.scale > 0) {
            projectedPoints.push({ x: pos.x, y: pos.y, z: p.z, p });
        }
      });

      // Draw Lines
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.08)';
      ctx.lineWidth = 0.5;
      
      for (let i = 0; i < projectedPoints.length; i+=2) {
         const p1 = projectedPoints[i];
         for (let j = 1; j < 5; j++) {
            if (i+j >= projectedPoints.length) break;
            const p2 = projectedPoints[i+j];
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const dist = dx*dx + dy*dy;
            
            if (dist < connectionDistance * connectionDistance) {
                 ctx.beginPath();
                 ctx.moveTo(p1.x, p1.y);
                 ctx.lineTo(p2.x, p2.y);
                 ctx.stroke();
            }
         }
      }

      // Draw Particles
      projectedPoints.forEach(point => {
        const opacity = Math.min(1, (point.p.z + 1000) / 2000); 
        ctx.fillStyle = `rgba(0,0,0,${opacity})`;
        ctx.beginPath();
        ctx.arc(point.x, point.y, point.p.size * point.p.project(centerX, centerY).scale, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      updateShape();
    };
    
    // Mouse Events
    const handleMouseMove = (e: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        mouse.isActive = true;
    };
    const handleMouseLeave = () => { mouse.isActive = false; };

    // Touch Events
    const handleTouchMove = (e: TouchEvent) => {
        // e.preventDefault(); // Prevent scrolling while interacting with canvas
        const rect = canvas.getBoundingClientRect();
        if (e.touches.length > 0) {
            mouse.x = e.touches[0].clientX - rect.left;
            mouse.y = e.touches[0].clientY - rect.top;
            mouse.isActive = true;
        }
    };
    const handleTouchEnd = () => { mouse.isActive = false; };

    window.addEventListener('resize', handleResize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
    canvas.addEventListener('touchend', handleTouchEnd);
    canvas.addEventListener('touchstart', handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleTouchEnd);
      canvas.removeEventListener('touchstart', handleTouchMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [shape]); 

  return (
    <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full bg-[#f4f4f0] transition-opacity duration-1000 touch-action-none" 
    />
  );
};
