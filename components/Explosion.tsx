
import React from 'react';
import type { ExplosionState } from '../types';
import { EXPLOSION_DURATION } from '../constants';

interface ExplosionProps {
    explosion: ExplosionState;
}

export const Explosion: React.FC<ExplosionProps> = ({ explosion }) => {
    return (
        <div
            className="absolute rounded-full"
            style={{
                left: explosion.position.x,
                top: explosion.position.y,
                width: explosion.size,
                height: explosion.size,
                background: 'radial-gradient(circle, rgba(255,255,0,1) 0%, rgba(255,165,0,0.8) 50%, rgba(255,0,0,0) 70%)',
                animation: `explode ${EXPLOSION_DURATION}ms ease-out forwards`,
            }}
        >
          <style>{`
            @keyframes explode {
              from {
                transform: scale(0);
                opacity: 1;
              }
              to {
                transform: scale(1.5);
                opacity: 0;
              }
            }
          `}</style>
        </div>
    );
};
