import React from 'react';

interface PauseButtonProps {
    onPause: () => void;
}

export const PauseButton: React.FC<PauseButtonProps> = ({ onPause }) => {
    return (
        <button
            onClick={onPause}
            className="absolute bottom-4 right-20 w-14 h-14 rounded-full flex items-center justify-center text-3xl transition-all duration-300 z-20"
            style={{
                backgroundColor: 'rgba(107, 114, 128, 0.7)',
                boxShadow: '0 0 12px #6b7280',
                textShadow: '0 0 5px #000'
            }}
            aria-label="일시정지"
        >
            ⏸︎
        </button>
    );
};
