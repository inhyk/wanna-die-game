import React from 'react';
import { type ActiveQuest } from '../types';

interface QuestUIProps {
    activeQuest: ActiveQuest | null;
}

export const QuestUI: React.FC<QuestUIProps> = ({ activeQuest }) => {
    if (!activeQuest) {
        return null;
    }

    const { quest, progress } = activeQuest;
    const progressClamped = Math.min(progress, quest.goal);

    return (
        <div className="absolute top-4 right-4 text-right" style={{textShadow: '2px 2px #000'}}>
            <div className="text-lg text-purple-400">{quest.title}</div>
            <div className="text-xl text-yellow-400">{progressClamped} / {quest.goal}</div>
        </div>
    );
};