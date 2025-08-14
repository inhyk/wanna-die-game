import React from 'react';
import type { BossState } from '../types';

interface BossHealthBarProps {
    boss: BossState;
}

export const BossHealthBar: React.FC<BossHealthBarProps> = ({ boss }) => {
    const healthPercentage = (boss.hp / boss.maxHp) * 100;

    return (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-3/4 flex flex-col items-center z-20">
            <div className="text-lg text-red-400 mb-1" style={{textShadow: '2px 2px #000'}}>
                {boss.name}
            </div>
            <div className="w-full h-6 bg-gray-800 border-2 border-gray-500 rounded-full overflow-hidden">
                <div
                    className="h-full bg-gradient-to-r from-red-400 to-red-600 transition-all duration-300 ease-linear"
                    style={{ 
                        width: `${healthPercentage}%`,
                        boxShadow: '0 0 10px #f00'
                    }}
                />
            </div>
        </div>
    );
};