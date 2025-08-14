import React from 'react';

interface MusicToggleButtonProps {
    isMusicOn: boolean;
    onToggle: () => void;
}

export const MusicToggleButton: React.FC<MusicToggleButtonProps> = ({ isMusicOn, onToggle }) => {
    return (
        <button
            onClick={onToggle}
            className="absolute bottom-4 right-4 w-14 h-14 rounded-full flex items-center justify-center text-3xl transition-all duration-300 z-20"
            style={{
                backgroundColor: isMusicOn ? 'rgba(34, 197, 94, 0.7)' : 'rgba(107, 114, 128, 0.7)',
                boxShadow: isMusicOn ? '0 0 12px #22c55e' : '0 0 12px #6b7280',
                textShadow: '0 0 5px #000'
            }}
            aria-label={isMusicOn ? '음악 끄기' : '음악 켜기'}
        >
            {isMusicOn ? '🎵' : '🔇'}
        </button>
    );
};
