import React from 'react';
import type { BulletState } from '../types';

interface BulletProps {
    bullet: BulletState;
}

export const Bullet: React.FC<BulletProps> = ({ bullet }) => {
    const isPlayerBullet = bullet.source === 'player';
    const color = isPlayerBullet ? '#facc15' : '#2dd4bf'; // Yellow for player, Teal for drone
    const shadowColor = isPlayerBullet ? '#ff0' : '#2dd4bf';

    return (
        <div
            className="absolute rounded-full"
            style={{
                left: bullet.position.x,
                top: bullet.position.y,
                width: bullet.width,
                height: bullet.height,
                backgroundColor: color,
                boxShadow: `0 0 8px ${shadowColor}, 0 0 12px ${shadowColor}`,
            }}
        />
    );
};