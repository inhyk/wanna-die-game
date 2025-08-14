import React from 'react';
import { type PlayerState } from '../types';
import * as C from '../constants';

interface GameUIProps {
    score: number;
}

export const GameUI: React.FC<GameUIProps> = ({ score }) => {
    return (
        <>
            <div className="absolute top-4 left-4 text-2xl text-yellow-400" style={{textShadow: '2px 2px #000'}}>
                점수: {score}
            </div>
        </>
    );
};