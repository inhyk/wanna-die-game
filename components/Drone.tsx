import React from 'react';
import type { DroneState } from '../types';

interface DroneProps {
    drone: DroneState;
}

export const Drone: React.FC<DroneProps> = ({ drone }) => {
    return (
        <div
            className="absolute bg-teal-400"
            style={{
                left: drone.position.x,
                top: drone.position.y,
                width: drone.width,
                height: drone.height,
                borderRadius: '50%',
                boxShadow: '0 0 8px #2dd4bf, 0 0 12px #2dd4bf',
                border: '2px solid #5eead4'
            }}
        />
    );
};