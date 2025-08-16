

import { useEffect, useCallback } from 'react';

export const useKeyboardInput = ({ onKeyDown, onKeyUp }: {
    onKeyDown: (code: string) => void;
    onKeyUp: (code: string) => void;
}): void => {
    
    const handleKeyDown = useCallback((event: KeyboardEvent) => {
        onKeyDown(event.code);
    }, [onKeyDown]);

    const handleKeyUp = useCallback((event: KeyboardEvent) => {
        onKeyUp(event.code);
    }, [onKeyUp]);

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, [handleKeyDown, handleKeyUp]);
};
