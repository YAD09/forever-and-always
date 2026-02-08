
import React, { useMemo } from 'react';

const HeartCanvas: React.FC = () => {
  const hearts = useMemo(() => {
    return [...Array(30)].map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: `${Math.random() * 2 + 0.5}rem`,
      delay: `${Math.random() * 10}s`,
      duration: `${Math.random() * 15 + 10}s`,
      rotation: `${Math.random() * 360}deg`,
      opacity: Math.random() * 0.4 + 0.1
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10 bg-gradient-to-b from-rose-50 to-pink-100">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute text-pink-300 animate-float transition-opacity"
          style={{
            left: heart.left,
            top: heart.top,
            fontSize: heart.size,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
            transform: `rotate(${heart.rotation})`,
            opacity: heart.opacity
          }}
        >
          ❤
        </div>
      ))}
    </div>
  );
};

export default HeartCanvas;
