import React from 'react';
import * as C from '../constants';
import type { Skin } from '../types';

interface SkinsScreenProps {
    onSelect: (skinId: string) => void;
    onBack: () => void;
    credits: number;
    unlockedSkinIds: Set<string>;
    onPurchase: (skinId: string) => void;
}

const SkinPreview: React.FC<{ skin: Skin }> = ({ skin }) => (
    <div className="relative" style={{ width: C.PLAYER_WIDTH, height: C.PLAYER_HEIGHT }}>
        <div
            className="absolute"
            style={{
                width: '100%',
                height: '100%',
                clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                backgroundColor: skin.primaryColor,
                boxShadow: `0 0 8px ${skin.shadowColor}`,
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


export const SkinsScreen: React.FC<SkinsScreenProps> = ({ onSelect, onBack, credits, unlockedSkinIds, onPurchase }) => {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center text-center text-white p-8">
            <h1 className="text-4xl md:text-5xl text-blue-400 mb-2" style={{ textShadow: '0 0 10px #00f, 0 0 20px #00f' }}>
                스킨 상점
            </h1>
            <p className="text-2xl text-cyan-300 mb-6" style={{textShadow: '0 0 8px #0ff'}}>
                보유 크레딧: {credits} C
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 max-h-[60vh] overflow-y-auto pr-2">
                {C.SKIN_LIST.map((skin) => {
                    const isUnlocked = unlockedSkinIds.has(skin.id);
                    const canAfford = credits >= skin.price;

                    return (
                        <div key={skin.id} className={`flex flex-col items-center p-4 bg-black bg-opacity-50 border-2 ${isUnlocked ? 'border-cyan-400' : 'border-gray-600'} rounded-lg h-full w-full max-w-xs`}>
                            <div className="mb-4 pt-2">
                               <SkinPreview skin={skin} />
                            </div>
                            <p className="text-lg mb-2 text-gray-300">{skin.name}</p>
                            <div className="text-xs text-left mb-4 flex-grow w-full px-2 min-h-[60px]">
                                <p className="font-bold text-cyan-300">{skin.skill.name}</p>
                                <p className="text-gray-400 whitespace-pre-wrap">{skin.skill.description}</p>
                            </div>
                            {isUnlocked ? (
                                <button
                                    onClick={() => onSelect(skin.id)}
                                    className="bg-blue-500 text-black px-6 py-2 text-md tracking-widest hover:bg-blue-400 transition-colors duration-300 w-full mt-auto"
                                    style={{ boxShadow: `0 0 10px ${skin.shadowColor}` }}
                                >
                                    선택
                                </button>
                            ) : (
                                <button
                                    onClick={() => onPurchase(skin.id)}
                                    disabled={!canAfford}
                                    className={`text-black px-6 py-2 text-md tracking-widest transition-colors duration-300 w-full mt-auto ${
                                        canAfford
                                        ? 'bg-green-500 hover:bg-green-400'
                                        : 'bg-gray-600 cursor-not-allowed text-gray-400'
                                    }`}
                                    style={{ boxShadow: canAfford ? `0 0 10px #22c55e` : 'none' }}
                                >
                                    {skin.price} C - 구매
                                </button>
                            )}
                        </div>
                    );
                })}
            </div>

            <button
                onClick={onBack}
                className="bg-yellow-400 text-black px-8 py-4 text-xl tracking-widest hover:bg-yellow-300 transition-colors duration-300 w-64"
                style={{ boxShadow: '0 0 15px #ff0, 0 0 25px #ff0' }}
            >
                메뉴로 돌아가기
            </button>
        </div>
    );
};