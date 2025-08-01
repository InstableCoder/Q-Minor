import React, { useEffect, useRef } from 'react';
import { Box } from '@mui/material';

const Background3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mousePos.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };

      // Update CSS custom properties for interactive effects
      container.style.setProperty('--mouse-x', `${mousePos.current.x}`);
      container.style.setProperty('--mouse-y', `${mousePos.current.y}`);
    };

    container.addEventListener('mousemove', handleMouseMove);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <Box
      ref={containerRef}
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        background: `
          radial-gradient(circle at calc(var(--mouse-x, 0.5) * 100%) calc(var(--mouse-y, 0.5) * 100%), 
            rgba(255, 138, 101, 0.1) 0%, 
            transparent 50%),
          linear-gradient(135deg, #FFE5CC 0%, #F8F6F0 50%, #E8F5E8 100%)
        `,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: '10%',
          left: '10%',
          width: '80px',
          height: '80px',
          background: 'rgba(255, 138, 101, 0.1)',
          borderRadius: '50%',
          animation: 'float 8s ease-in-out infinite',
          transform: `translate(
            calc(var(--mouse-x, 0.5) * 20px), 
            calc(var(--mouse-y, 0.5) * 20px)
          )`,
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          top: '60%',
          right: '15%',
          width: '60px',
          height: '60px',
          background: 'rgba(129, 199, 132, 0.1)',
          borderRadius: '50%',
          animation: 'float 6s ease-in-out infinite reverse',
          transform: `translate(
            calc(var(--mouse-x, 0.5) * -15px), 
            calc(var(--mouse-y, 0.5) * -15px)
          )`,
        },
      }}
    >
      {/* Floating geometric shapes */}
      <Box
        sx={{
          position: 'absolute',
          top: '20%',
          right: '20%',
          width: '40px',
          height: '40px',
          background: 'rgba(100, 181, 246, 0.08)',
          borderRadius: '8px',
          animation: 'float 10s ease-in-out infinite',
          transform: `translate(
            calc(var(--mouse-x, 0.5) * 10px), 
            calc(var(--mouse-y, 0.5) * 10px)
          )`,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '20%',
          left: '20%',
          width: '50px',
          height: '50px',
          background: 'rgba(255, 183, 77, 0.08)',
          borderRadius: '50%',
          animation: 'float 7s ease-in-out infinite',
          transform: `translate(
            calc(var(--mouse-x, 0.5) * -12px), 
            calc(var(--mouse-y, 0.5) * -12px)
          )`,
        }}
      />
    </Box>
  );
};

export default Background3D;