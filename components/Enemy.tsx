
import React from 'react';
import { EnemyType, type EnemyState } from '../types';

interface EnemyProps {
    enemy: EnemyState;
}

const getEnemyStyle = (type: EnemyType) => {
    switch (type) {
        case EnemyType.SINE_WAVE:
            return {
                backgroundColor: '#9333ea', // purple-600
                clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)', // Diamond
                boxShadow: '0 0 10px #a855f7, 0 0 20px #a855f7',
            };
        case EnemyType.SHOOTER:
            return {
                backgroundColor: '#64748b', // slate-500
                clipPath: 'polygon(0 0, 100% 0, 80% 100%, 20% 100%)', // Inverted Trapezoid
                boxShadow: '0 0 10px #94a3b8, 0 0 20px #94a3b8',
            };
        case EnemyType.GRUNT:
        default:
            return {
                backgroundColor: '#ef4444', // red-500
                clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)',
                boxShadow: '0 0 10px #f87171, 0 0 20px #f87171',
            };
    }
};

export const Enemy: React.FC<EnemyProps> = ({ enemy }) => {
    const style = getEnemyStyle(enemy.type);
    
    return (
        <div
            className="absolute"
            style={{
                left: enemy.position.x,
                top: enemy.position.y,
                width: enemy.width,
                height: enemy.height,
                ...style,
            }}
        />
    );
};