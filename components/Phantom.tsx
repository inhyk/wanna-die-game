import React from 'react';
import type { PhantomState } from '../types';

interface PhantomProps {
    phantom: PhantomState;
}

export const Phantom: React.FC<PhantomProps> = ({ phantom }) => {
    return (
        <div
            className="absolute transition-opacity duration-500"
            style={{
                left: phantom.position.x,
                top: phantom.position.y,
                width: phantom.width,
                height: phantom.height,
                opacity: 0.6,
                filter: 'blur(1px)',
                animation: `fadeIn ${phantom.duration}ms ease-out forwards`,
            }}
        >
            <div
                className="w-full h-full"
                style={{
                    clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                    backgroundColor: '#38bdf8', // sky-400
                    boxShadow: '0 0 10px #0ea5e9, 0 0 20px #0ea5e9',
                }}
            />
            <style>{`
                @keyframes fadeIn {
                    0% { opacity: 0; transform: translateY(20px); }
                    10% { opacity: 0.6; transform: translateY(0); }
                    90% { opacity: 0.6; }
                    100% { opacity: 0; }
                }
            `}</style>
        </div>
    );
};
