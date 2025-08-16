import React from 'react';

type Action = 'left' | 'right' | 'fire' | 'skill';

interface MobileControlsProps {
    onActionStart: (action: Action) => void;
    onActionEnd: (action: Action) => void;
}

const ControlButton: React.FC<{
    children: React.ReactNode;
    onActionStart: () => void;
    onActionEnd: () => void;
    className?: string;
}> = ({ children, onActionStart, onActionEnd, className }) => (
    <div
        className={`w-20 h-20 bg-gray-500/50 rounded-full flex items-center justify-center text-4xl text-white select-none active:bg-gray-400/70 ${className}`}
        onTouchStart={(e) => { e.preventDefault(); onActionStart(); }}
        onTouchEnd={(e) => { e.preventDefault(); onActionEnd(); }}
        onMouseDown={(e) => { e.preventDefault(); onActionStart(); }} // For desktop testing
        onMouseUp={(e) => { e.preventDefault(); onActionEnd(); }}
        onMouseLeave={(e) => { e.preventDefault(); onActionEnd(); }}
    >
        {children}
    </div>
);

export const MobileControls: React.FC<MobileControlsProps> = ({ onActionStart, onActionEnd }) => {
    return (
        <div className="absolute inset-0 z-30 pointer-events-none">
            {/* Movement Controls */}
            <div className="absolute bottom-8 left-8 flex gap-4 pointer-events-auto">
                <ControlButton onActionStart={() => onActionStart('left')} onActionEnd={() => onActionEnd('left')}>
                    ᐊ
                </ControlButton>
                <ControlButton onActionStart={() => onActionStart('right')} onActionEnd={() => onActionEnd('right')}>
                    ᐅ
                </ControlButton>
            </div>
            {/* Action Controls */}
            <div className="absolute bottom-8 right-8 flex gap-4 pointer-events-auto">
                 <ControlButton
                    className="w-24 h-24 bg-red-600/50 text-xl active:bg-red-500/70"
                    onActionStart={() => onActionStart('fire')}
                    onActionEnd={() => onActionEnd('fire')}
                >
                    발사
                </ControlButton>
                <ControlButton
                    className="bg-purple-600/50 active:bg-purple-500/70"
                    onActionStart={() => onActionStart('skill')}
                    onActionEnd={() => onActionEnd('skill')}
                >
                    ⚙️
                </ControlButton>
            </div>
        </div>
    );
};
