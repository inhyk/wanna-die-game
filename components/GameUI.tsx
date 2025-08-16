import React from 'react';
import { type PlayerState } from '../types';
import * as C from '../constants';

interface GameUIProps {
    score: number;
    highScore: number;
    isAutoFireOn: boolean;
}

export const GameUI: React.FC<GameUIProps> = ({ score, highScore, isAutoFireOn }) => {
    return (
        <>
            <div className="absolute top-4 left-4 text-yellow-400" style={{textShadow: '2px 2px #000'}}>
                <div className="text-2xl">점수: {score}</div>
                <div className="text-lg text-gray-300">최고: {highScore}</div>
            </div>
            {isAutoFireOn && (
                <div className="absolute top-12 right-4 text-lg text-green-400" style={{textShadow: '2px 2px #000'}}>
                    자동 발사 ON
                </div>
            )}
        </>
    );
};