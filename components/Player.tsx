import React from 'react';
import type { PlayerState } from '../types';
import * as C from '../constants';

interface PlayerProps {
    player: PlayerState;
}

export const Player: React.FC<PlayerProps> = ({ player }) => {
    const skin = C.SKIN_LIST.find(s => s.id === player.skinId) || C.SKIN_LIST[0];

    return (
        <div
            className="absolute"
            style={{
                left: player.position.x,
                top: player.position.y,
                width: player.width,
                height: player.height,
            }}
        >
            {/* Shield Effect */}
            {player.hasShield && (
                 <div 
                     className="absolute rounded-full animate-pulse bg-cyan-400/20"
                     style={{
                         left: '50%',
                         top: '50%',
                         transform: 'translate(-50%, -50%)',
                         width: C.PLAYER_WIDTH * 1.6,
                         height: C.PLAYER_WIDTH * 1.6,
                         border: '2px solid #06b6d4',
                         boxShadow: '0 0 15px #06b6d4, inset 0 0 10px #06b6d4',
                     }}
                 />
            )}
             {/* Turret Mode Effect */}
            {player.isTurretModeActive && (
                 <div 
                     className="absolute rounded-full animate-pulse bg-red-900/60"
                     style={{
                         left: '50%',
                         top: '50%',
                         transform: 'translate(-50%, -50%)',
                         width: C.PLAYER_WIDTH * 1.5,
                         height: C.PLAYER_WIDTH * 1.5,
                         border: '2px solid #fca5a5',
                         boxShadow: '0 0 25px #b91c1c, inset 0 0 15px #b91c1c',
                     }}
                 />
            )}
             {/* Glass Cannon Effect */}
            {player.isGlassCannonActive && !player.isTurretModeActive && (
                 <div 
                     className="absolute rounded-full animate-pulse bg-red-500/20"
                     style={{
                         left: '50%',
                         top: '50%',
                         transform: 'translate(-50%, -50%)',
                         width: C.PLAYER_WIDTH * 1.8,
                         height: C.PLAYER_WIDTH * 1.8,
                         border: '2px solid #ef4444',
                         boxShadow: '0 0 15px #ef4444, inset 0 0 10px #ef4444',
                     }}
                 />
            )}
            {/* Ship Body */}
            <div
                className="absolute w-full h-full transition-opacity duration-200"
                style={{
                    clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                    backgroundColor: skin.primaryColor,
                    boxShadow: `0 0 10px ${skin.shadowColor}, 0 0 20px ${skin.shadowColor}`,
                    opacity: player.isInvincible ? 0.5 : 1,
                }}
            >
                <div 
                    className="absolute w-2 h-4 left-1/2 -translate-x-1/2"
                    style={{ 
                        top: '-10px',
                        clipPath: 'polygon(50% 0, 0 100%, 100% 100%)',
                        backgroundColor: skin.cockpitColor,
                    }}
                ></div>
            </div>
        </div>
    );
};