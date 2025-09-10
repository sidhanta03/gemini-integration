import { useEffect, useRef } from 'react';
import './MagnetLines.css';

function MagnetLines({
  lineCount = 10,
  lineColor = '#007bff',
  attractionStrength = 0.05,
  canvasWidth = 600,
  canvasHeight = 200
}) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const linesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Initialize lines with random positions
    linesRef.current = Array.from({ length: lineCount }, () => ({
      x: Math.random() * canvasWidth,
      y: Math.random() * canvasHeight,
      vx: 0,
      vy: 0,
      originalX: Math.random() * canvasWidth,
      originalY: Math.random() * canvasHeight
    }));

    // Update mouse position
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      linesRef.current.forEach((line) => {
        // Calculate attraction to cursor
        const dx = mouseRef.current.x - line.x;
        const dy = mouseRef.current.y - line.y;
        line.vx += dx * attractionStrength;
        line.vy += dy * attractionStrength;

        // Add slight return force to original position
        line.vx += (line.originalX - line.x) * 0.01;
        line.vy += (line.originalY - line.y) * 0.01;

        // Dampen velocity
        line.vx *= 0.95;
        line.vy *= 0.95;

        // Update position
        line.x += line.vx;
        line.y += line.vy;

        // Draw line
        ctx.beginPath();
        ctx.moveTo(line.originalX, line.originalY);
        ctx.lineTo(line.x, line.y);
        ctx.strokeStyle = lineColor;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [lineCount, lineColor, attractionStrength, canvasWidth, canvasHeight]);

  return (
    <canvas
      ref={canvasRef}
      className="magnet-lines"
      width={canvasWidth}
      height={canvasHeight}
    />
  );
}

export default MagnetLines;