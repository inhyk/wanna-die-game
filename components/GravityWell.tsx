import React from 'react';
import type { GravityWellState } from '../types';

interface GravityWellProps {
    well: GravityWellState;
}

export const GravityWell: React.FC<GravityWellProps> = ({ well }) => {
    return (
        <div
            className="absolute rounded-full pointer-events-none"
            style={{
                left: well.position.x - well.radius + 50 / 2, // center on player
                top: well.position.y - well.radius + 30 / 2,
                width: well.radius * 2,
                height: well.radius * 2,
                background: 'radial-gradient(circle, rgba(139, 92, 246, 0) 0%, rgba(139, 92, 246, 0.4) 70%, rgba(76, 29, 149, 0.6) 100%)',
                animation: `spin 4s linear infinite, well-fade-in-out ${well.duration}ms ease-out forwards`,
                transformOrigin: 'center center',
            }}
        >
          <style>{`
            @keyframes spin {
              from { transform: rotate(0deg) scale(1); }
              to { transform: rotate(360deg) scale(1); }
            }
            @keyframes well-fade-in-out {
              0% { opacity: 0; transform: scale(0.5) rotate(0deg); }
              10% { opacity: 1; transform: scale(1) rotate(36deg); }
              90% { opacity: 1; transform: scale(1) rotate(324deg); }
              100% { opacity: 0; transform: scale(1.2) rotate(360deg); }
            }
          `}</style>
        </div>
    );
};
