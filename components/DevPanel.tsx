
import React from 'react';

interface DevPanelProps {
    godMode: boolean;
    noCooldown: boolean;
    allSkinsUnlocked: boolean;
    maxUpgrades: boolean;
}

export const DevPanel: React.FC<DevPanelProps> = ({ godMode, noCooldown, allSkinsUnlocked, maxUpgrades }) => {
    return (
        <div 
            className="absolute bottom-4 left-4 bg-black/60 text-white text-xs p-3 rounded-lg border-2 border-purple-600 z-50"
            style={{ textShadow: '1px 1px #000' }}
        >
            <h3 className="text-lg text-purple-400 mb-2">개발자 모드</h3>
            <ul className="space-y-1">
                <li>무적 [G]: <span className={godMode ? 'text-green-400' : 'text-red-400'}>{godMode ? 'ON' : 'OFF'}</span></li>
                <li>쿨다운 없음 [N]: <span className={noCooldown ? 'text-green-400' : 'text-red-400'}>{noCooldown ? 'ON' : 'OFF'}</span></li>
                <li className="text-gray-400">크레딧 추가 [C]</li>
                <li>모든 스킨 잠금해제 [U]: <span className={allSkinsUnlocked ? 'text-green-400' : 'text-red-400'}>{allSkinsUnlocked ? 'ON' : 'OFF'}</span></li>
                <li>모든 업그레이드 MAX [P]: <span className={maxUpgrades ? 'text-green-400' : 'text-red-400'}>{maxUpgrades ? 'ON' : 'OFF'}</span></li>
                <li className="text-gray-400">적 파괴 [K]</li>
                <li className="text-gray-400">보스 데미지 [B]</li>
            </ul>
        </div>
    );
};
