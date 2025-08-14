import React from 'react';
import type { ChainLightningState } from '../types';
import { CHAIN_LIGHTNING_DURATION } from '../constants';

interface ChainLightningProps {
    lightning: ChainLightningState;
}

export const ChainLightning: React.FC<ChainLightningProps> = ({ lightning }) => {
    const { from, to } = lightning;
    
    // Create jagged line points for a more electric look
    const points = [from];
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const distance = Math.hypot(dx, dy);
    const segmentCount = Math.max(5, Math.floor(distance / 15));
    
    for (let i = 1; i < segmentCount; i++) {
        const t = i / segmentCount;
        const offset = 15 * (1 - Math.abs(t - 0.5) * 2); // Thicker in the middle
        points.push({
            x: from.x + dx * t + (Math.random() - 0.5) * offset,
            y: from.y + dy * t + (Math.random() - 0.5) * offset
        });
    }
    points.push(to);
    
    const pointsString = points.map(p => `${p.x},${p.y}`).join(' ');

    return (
        <svg 
            className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-visible"
            style={{ animation: `lightningFadeOut ${CHAIN_LIGHTNING_DURATION}ms linear forwards`}}
        >
            <defs>
                <filter id="lightning-glow">
                    <feGaussianBlur stdDeviation="3.5" result="coloredBlur"></feGaussianBlur>
                    <feMerge>
                        <feMergeNode in="coloredBlur"></feMergeNode>
                        <feMergeNode in="SourceGraphic"></feMergeNode>
                    </feMerge>
                </filter>
            </defs>
            <polyline 
                points={pointsString}
                fill="none"
                stroke="#fef08a" // yellow-200
                strokeWidth="4"
                strokeLinecap="round"
                style={{ filter: 'url(#lightning-glow)' }}
            />
            <polyline 
                points={pointsString}
                fill="none"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
            />
            <style>{`
                @keyframes lightningFadeOut {
                    from { opacity: 1; }
                    to { opacity: 0; }
                }
            `}</style>
        </svg>
    );
};
