import React, { useEffect, useRef } from 'react';

export const useGameLoop = (callback: () => void, isRunning: boolean) => {
    const requestRef = useRef<number | null>(null);
    const previousTimeRef = useRef<number | null>(null);
    const savedCallback = useRef(callback);

    // Update the ref to the latest callback on every render
    useEffect(() => {
        savedCallback.current = callback;
    }, [callback]);

    useEffect(() => {
        const animate = (time: number) => {
            if (previousTimeRef.current !== null) {
                // Execute the latest callback from the ref
                savedCallback.current();
            }
            previousTimeRef.current = time;
            // Continue the loop
            requestRef.current = requestAnimationFrame(animate);
        };

        if (isRunning) {
            // Start the animation loop
            previousTimeRef.current = null; // Reset time to avoid large jump on first frame
            requestRef.current = requestAnimationFrame(animate);
        }
        
        return () => {
            // Cleanup: stop the animation loop
            if (requestRef.current !== null) {
                cancelAnimationFrame(requestRef.current);
            }
        };
    }, [isRunning]); // Only re-run the effect if `isRunning` changes
};
