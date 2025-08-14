import React from 'react';
import * as C from '../constants';
import type { PlayerUpgrades } from '../types';

interface UpgradesScreenProps {
    onPurchase: (upgradeId: keyof PlayerUpgrades) => void;
    onBack: () => void;
    credits: number;
    upgrades: PlayerUpgrades;
}

export const UpgradesScreen: React.FC<UpgradesScreenProps> = ({ onPurchase, onBack, credits, upgrades }) => {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center text-center text-white p-8 animate-fadeIn">
             <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-fadeIn { animation: fadeIn 0.3s ease-out forwards; }
            `}</style>
            <h1 className="text-4xl md:text-5xl text-yellow-400 mb-2" style={{ textShadow: '0 0 10px #ff0, 0 0 20px #ff0' }}>
                업그레이드
            </h1>
            <p className="text-2xl text-cyan-300 mb-6" style={{textShadow: '0 0 8px #0ff'}}>
                보유 크레딧: {credits} C
            </p>

            <div className="w-full max-w-lg space-y-4 mb-8 max-h-[60vh] overflow-y-auto pr-2">
                {Object.values(C.UPGRADE_DEFINITIONS).map((def) => {
                    const currentLevel = upgrades[def.id] || 0;
                    const isMaxLevel = currentLevel >= def.maxLevel;
                    const cost = isMaxLevel ? 0 : def.getCost(currentLevel);
                    const canAfford = credits >= cost;
                    const currentEffect = def.getEffect(currentLevel);
                    
                    return (
                        <div key={def.id} className="flex flex-col items-center p-4 bg-black bg-opacity-60 border-2 border-yellow-800 rounded-lg">
                            <div className="w-full text-left mb-2">
                                <h3 className="text-xl text-yellow-300">{def.name}</h3>
                                <p className="text-sm text-gray-400">{def.description(currentLevel)}</p>
                            </div>
                            <div className="w-full flex items-center justify-between mt-2">
                                <div className="text-left">
                                    <p className="text-md">레벨: <span className="text-cyan-400">{currentLevel} / {def.maxLevel}</span></p>
                                    <p className="text-md">현재 효과: <span className="text-green-400">{def.formatEffect(currentEffect)}</span></p>
                                </div>
                                <button
                                    onClick={() => onPurchase(def.id)}
                                    disabled={!canAfford || isMaxLevel}
                                    className={`text-black px-4 py-3 text-md tracking-widest transition-colors duration-300 w-40 ${
                                        isMaxLevel
                                        ? 'bg-gray-700 text-gray-400'
                                        : canAfford
                                        ? 'bg-green-500 hover:bg-green-400'
                                        : 'bg-gray-600 cursor-not-allowed text-gray-400'
                                    }`}
                                    style={{ boxShadow: canAfford && !isMaxLevel ? `0 0 10px #22c55e` : 'none' }}
                                >
                                    {isMaxLevel ? '최대 레벨' : `${cost} C - 구매`}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>

            <button
                onClick={onBack}
                className="bg-cyan-400 text-black px-8 py-4 text-xl tracking-widest hover:bg-cyan-300 transition-colors duration-300 w-64"
                style={{ boxShadow: '0 0 15px #0ff, 0 0 25px #0ff' }}
            >
                메뉴로 돌아가기
            </button>
        </div>
    );
};
