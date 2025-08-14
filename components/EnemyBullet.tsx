import React from 'react';
import type { EnemyBulletState } from '../types';

interface EnemyBulletProps {
    bullet: EnemyBulletState;
}

export const EnemyBullet: React.FC<EnemyBulletProps> = ({ bullet }) => {
    return (
        <div
            className="absolute rounded-full bg-red-500"
            style={{
                left: bullet.position.x,
                top: bullet.position.y,
                width: bullet.width,
                height: bullet.height,
                boxShadow: '0 0 8px #f00, 0 0 12px #f00',
            }}
        />
    );
};