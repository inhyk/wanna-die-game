import React from 'react';
import type { BossState } from '../types';

interface BossProps {
    boss: BossState;
}

export const Boss: React.FC<BossProps> = ({ boss }) => {
    return (
        <div
            className="absolute"
            style={{
                left: boss.position.x,
                top: boss.position.y,
                width: boss.width,
                height: boss.height,
            }}
        >
            <div 
                className="w-full h-full bg-indigo-900 border-4 border-purple-500 rounded-lg"
                style={{
                    boxShadow: '0 0 20px #8a2be2, inset 0 0 15px #4b0082',
                }}
            >
                {/* Cockpit */}
                <div
                    className="absolute top-1/3 left-1/2 -translate-x-1/2 w-1/4 h-1/4 bg-red-600 rounded-full animate-pulse"
                    style={{
                        boxShadow: '0 0 10px #f00, inset 0 0 5px #f00',
                    }}
                />
            </div>
        </div>
    );
};