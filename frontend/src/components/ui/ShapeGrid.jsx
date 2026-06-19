import { useEffect, useRef } from 'react';

const ShapeGrid = ({
  speed = 0.1,
  squareSize = 40,
  direction = 'diagonal',
  borderColor = 'rgba(0, 245, 255, 0.15)',
  hoverFillColor = 'rgba(0, 245, 255, 0.5)',
  shape = 'square',
  hoverColor = 'rgba(0, 245, 255, 0.8)',
  size = 37,
  isFixed = true,
}) => {
  const canvasRef = useRef(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const gridOffset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    let animationId;
    const finalSize = squareSize || size;

    const drawShape = (x, y, s, fillColor, borderCol) => {
      ctx.fillStyle = fillColor;
      ctx.strokeStyle = borderCol;
      ctx.lineWidth = 1;

      switch (shape) {
        case 'square':
          ctx.fillRect(x, y, s, s);
          ctx.strokeRect(x, y, s, s);
          break;
        case 'circle':
          ctx.beginPath();
          ctx.arc(x + s / 2, y + s / 2, s / 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          break;
        case 'hexagon':
          drawHexagon(x + s / 2, y + s / 2, s / 2);
          break;
        case 'triangle':
          drawTriangle(x, y, s);
          break;
        default:
          ctx.fillRect(x, y, s, s);
          ctx.strokeRect(x, y, s, s);
      }
    };

    const drawHexagon = (cx, cy, radius) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3;
        const x = cx + radius * Math.cos(angle);
        const y = cy + radius * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    };

    const drawTriangle = (x, y, size) => {
      ctx.beginPath();
      ctx.moveTo(x + size / 2, y);
      ctx.lineTo(x + size, y + size);
      ctx.lineTo(x, y + size);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    };

    const animate = () => {
      // Update grid offset based on direction
      switch (direction) {
        case 'up':
          gridOffset.current.y -= speed;
          break;
        case 'down':
          gridOffset.current.y += speed;
          break;
        case 'left':
          gridOffset.current.x -= speed;
          break;
        case 'right':
          gridOffset.current.x += speed;
          break;
        case 'diagonal':
          gridOffset.current.x += speed;
          gridOffset.current.y += speed;
          break;
        default:
          break;
      }

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw grid
      const cols = Math.ceil(canvas.width / finalSize) + 2;
      const rows = Math.ceil(canvas.height / finalSize) + 2;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * finalSize + (gridOffset.current.x % finalSize);
          const y = j * finalSize + (gridOffset.current.y % finalSize);

          const dist = Math.hypot(
            x + finalSize / 2 - mousePos.current.x,
            y + finalSize / 2 - mousePos.current.y
          );

          let fillColor = 'transparent';
          if (dist < finalSize * 2.5) {
            fillColor = hoverFillColor || hoverColor;
          }

          drawShape(x, y, finalSize, fillColor, borderColor);
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mousePos.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    animate();

    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, [speed, squareSize, direction, borderColor, hoverFillColor, shape, hoverColor, size]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: isFixed ? 'fixed' : 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  );
};

export default ShapeGrid;
