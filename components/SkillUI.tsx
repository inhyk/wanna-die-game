import React from 'react';
import { type Skin, SkillType, type PlayerState, type PlayerUpgrades } from '../types';
import * as C from '../constants';

interface SkillUIProps {
    skin: Skin;
    player: PlayerState;
    isTimeSlowed: boolean;
    upgrades: PlayerUpgrades;
}

const getCooldownInfo = (skill: Skin['skill'], lastUsedTime: number, upgrades: PlayerUpgrades) => {
    if (!skill.cooldown) return { percent: 0, remaining: '0.0', actualCooldown: 0 };
    
    const cooldownLevel = upgrades.skillCooldown || 0;
    const cooldownReduction = C.UPGRADE_DEFINITIONS.skillCooldown.getEffect(cooldownLevel);
    const actualCooldown = skill.cooldown * (1 - cooldownReduction);

    const now = Date.now();
    const timeSinceUse = (now - lastUsedTime) / 1000;
    const percent = Math.min((timeSinceUse / actualCooldown) * 100, 100);
    const remaining = Math.max(0, actualCooldown - timeSinceUse).toFixed(1);

    return { percent, remaining, actualCooldown };
};


export const SkillUI: React.FC<SkillUIProps> = ({ skin, player, isTimeSlowed, upgrades }) => {
    const { skill } = skin;

    // Do not render UI for passive skills
    if (!skill.cooldown) {
        return null;
    }

    const lastUsedTime = player.activeSkillLastUsed;
    const { percent: cooldownPercent, remaining: remainingCooldown } = getCooldownInfo(skill, lastUsedTime, upgrades);
    const isReady = cooldownPercent >= 100;

    const getIcon = () => {
        switch(skill.type) {
            case SkillType.ACTIVE_BOMB: return '💥';
            case SkillType.ACTIVE_INVINCIBILITY: return '🛡️';
            case SkillType.ACTIVE_TIME_SLOW: return '⏳';
            case SkillType.ACTIVE_PULSE_WAVE: return '🌊';
            case SkillType.ACTIVE_TELEPORT: return '🌀';
            case SkillType.ACTIVE_GLASS_CANNON: return '🔥';
            case SkillType.ACTIVE_RECALL: return '⏪';
            case SkillType.ACTIVE_GRAVITY_WELL: return '🌌';
            case SkillType.ACTIVE_TURRET_MODE: return '⚙️';
            case SkillType.ACTIVE_SUMMON_PHANTOMS: return '👻';
            default: return '';
        }
    };
    
    let isActive = false;
    if (skill.type === SkillType.ACTIVE_TIME_SLOW && isTimeSlowed) isActive = true;
    if (skill.type === SkillType.ACTIVE_GLASS_CANNON && player.isGlassCannonActive) isActive = true;
    if (skill.type === SkillType.ACTIVE_TURRET_MODE && player.isTurretModeActive) isActive = true;
    if (skill.type === SkillType.ACTIVE_INVINCIBILITY && !isReady) {
        const now = Date.now();
        if (skill.duration && (now - lastUsedTime)/1000 < skill.duration) {
            isActive = true;
        }
    }


    return (
        <div 
            className="absolute flex flex-col items-center top-4 left-1/2 -translate-x-1/2 z-20"
            style={{textShadow: '2px 2px #000'}}
        >
            <div className={`relative flex items-center justify-center w-16 h-16 border-4 rounded-full transition-all duration-200 ${isReady ? 'border-yellow-400 bg-gray-800/50 shadow-[0_0_15px_#ff0]' : 'border-gray-600 bg-gray-900/50'}`}>
                <div 
                    className="absolute top-0 left-0 w-full h-full rounded-full -z-10"
                    style={{
                        background: `conic-gradient(#4ade80 ${cooldownPercent}%, transparent ${cooldownPercent}%)`,
                        opacity: isReady ? 0 : 0.5,
                        transform: 'scaleY(-1)'
                    }}
                />
                <span className={`text-4xl transition-transform duration-300 ${isReady ? 'scale-110' : ''} ${isActive ? 'animate-pulse' : ''}`}>{getIcon()}</span>
                {!isReady && !isActive && (
                     <span className="absolute text-lg text-white font-bold">{remainingCooldown}</span>
                )}
            </div>
            <div className={`mt-1 text-sm font-bold ${isReady ? 'text-yellow-300' : 'text-gray-400'}`}>
                {isReady ? `준비` : '재사용 대기'}
            </div>
        </div>
    );
};