import React from 'react';
import type { CreditPickupState } from '../types';

interface CreditPickupProps {
    pickup: CreditPickupState;
}

export const CreditPickup: React.FC<CreditPickupProps> = ({ pickup }) => {
    return (
        <div
            className="absolute rounded-full bg-cyan-400 animate-pulse"
            style={{
                left: pickup.position.x,
                top: pickup.position.y,
                width: pickup.width,
                height: pickup.height,
                boxShadow: '0 0 10px #22d3ee, inset 0 0 5px #a5f3fc',
                border: '2px solid #a5f3fc'
            }}
        >
            <div className="relative w-full h-full flex items-center justify-center">
                <span className="text-sm font-bold text-cyan-900" style={{ textShadow: 'none' }}>C</span>
            </div>
        </div>
    );
};