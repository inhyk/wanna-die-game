import React from 'react';
import { Difficulty, DeviceType } from '../types';

interface StartScreenProps {
    onStart: (difficulty: Difficulty) => void;
    onSkinsClick: () => void;
    onQuestsClick: () => void;
    onUpgradesClick: () => void;
    onSettingsClick: () => void;
    selectedQuestTitle: string | null;
    deviceType: DeviceType | null;
    highScore: number;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart, onSkinsClick, onQuestsClick, onUpgradesClick, onSettingsClick, selectedQuestTitle, deviceType, highScore }) => {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center text-center text-white p-8">
            <h1 className="text-4xl md:text-5xl text-red-500 mb-4" style={{textShadow: '0 0 10px #f00, 0 0 20px #f00'}}>
                죽고 싶은 게임
            </h1>
            
            <div className="mb-6">
                <p className="text-sm text-gray-400">최고 점수</p>
                <p className="text-3xl text-yellow-300">{highScore}</p>
            </div>
            
            <p className="text-sm text-gray-400 mb-6">난이도 선택</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-8">
                <button
                    onClick={() => onStart(Difficulty.PEACEFUL)}
                    className="bg-sky-300 text-black px-4 py-2 text-sm tracking-widest hover:bg-sky-200 transition-colors duration-300 w-40"
                    style={{boxShadow: '0 0 10px #a5f3fc'}}
                >
                    평화로움
                </button>
                <button
                    onClick={() => onStart(Difficulty.NOVICE)}
                    className="bg-lime-400 text-black px-4 py-2 text-sm tracking-widest hover:bg-lime-300 transition-colors duration-300 w-40"
                    style={{boxShadow: '0 0 10px #a3e635'}}
                >
                    초심자
                </button>
                <button
                    onClick={() => onStart(Difficulty.EASY)}
                    className="bg-green-500 text-black px-4 py-2 text-sm tracking-widest hover:bg-green-400 transition-colors duration-300 w-40"
                    style={{boxShadow: '0 0 10px #0f0'}}
                >
                    쉬움
                </button>
                <button
                    onClick={() => onStart(Difficulty.NORMAL)}
                    className="bg-yellow-400 text-black px-4 py-2 text-sm tracking-widest hover:bg-yellow-300 transition-colors duration-300 w-40 animate-pulse"
                    style={{boxShadow: '0 0 12px #ff0'}}
                >
                    보통
                </button>
                <button
                    onClick={() => onStart(Difficulty.HARD)}
                    className="bg-red-500 text-black px-4 py-2 text-sm tracking-widest hover:bg-red-400 transition-colors duration-300 w-40"
                    style={{boxShadow: '0 0 10px #f00'}}
                >
                    어려움
                </button>
                <button
                    onClick={() => onStart(Difficulty.NIGHTMARE)}
                    className="bg-purple-800 text-white px-4 py-2 text-sm tracking-widest hover:bg-purple-700 transition-colors duration-300 w-40"
                    style={{boxShadow: '0 0 10px #c084fc'}}
                >
                    악몽
                </button>
                 <button
                    onClick={() => onStart(Difficulty.INSANE)}
                    className="bg-indigo-600 text-white px-4 py-2 text-sm tracking-widest hover:bg-indigo-500 transition-colors duration-300 w-40"
                    style={{boxShadow: '0 0 10px #818cf8'}}
                >
                    정신나감
                </button>
                <button
                    onClick={() => onStart(Difficulty.IMPOSSIBLE)}
                    className="bg-gray-900 text-red-500 border-2 border-red-600 px-4 py-2 text-sm tracking-widest hover:bg-gray-800 transition-colors duration-300 w-40"
                    style={{boxShadow: '0 0 10px #f00, inset 0 0 8px #f00'}}
                >
                    불가능
                </button>
                <button
                    onClick={() => onStart(Difficulty.HELL)}
                    className="bg-black text-white border-2 border-red-700 px-4 py-2 text-sm tracking-widest hover:bg-gray-900 transition-colors duration-300 w-40"
                    style={{boxShadow: '0 0 15px #b91c1c, inset 0 0 10px #7f1d1d'}}
                >
                    지옥
                </button>
                <button
                    onClick={() => onStart(Difficulty.APOCALYPSE)}
                    className="bg-black text-purple-400 border-2 border-purple-500 px-4 py-2 text-sm tracking-widest hover:bg-gray-900 transition-colors duration-300 w-40"
                    style={{boxShadow: '0 0 15px #a855f7, inset 0 0 10px #581c87'}}
                >
                    아포칼립스
                </button>
                <button
                    onClick={() => onStart(Difficulty.ETERNAL_SUFFERING)}
                    className="bg-black text-red-700 border-2 border-red-900 px-4 py-2 text-sm tracking-widest hover:bg-gray-900 transition-colors duration-300 w-40"
                    style={{boxShadow: '0 0 15px #7f1d1d, inset 0 0 10px #450a0a'}}
                >
                    영원한 고통
                </button>
                <button
                    onClick={() => onStart(Difficulty.THE_VOID)}
                    className="bg-black text-gray-400 border-2 border-gray-600 px-4 py-2 text-sm tracking-widest hover:bg-gray-900 transition-colors duration-300 w-40"
                    style={{boxShadow: '0 0 15px #4b5563, inset 0 0 10px #1f2937'}}
                >
                    공허
                </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
                <button
                    onClick={onSkinsClick}
                    className="bg-blue-500 text-black px-6 py-3 text-md tracking-widest hover:bg-blue-400 transition-colors duration-300 w-40"
                    style={{boxShadow: '0 0 15px #00f, 0 0 25px #00f'}}
                >
                    스킨
                </button>
                <button
                    onClick={onQuestsClick}
                    className="bg-purple-600 text-black px-6 py-3 text-md tracking-widest hover:bg-purple-500 transition-colors duration-300 w-40"
                    style={{boxShadow: '0 0 15px #a0f, 0 0 25px #a0f'}}
                >
                    퀘스트
                </button>
                <button
                    onClick={onUpgradesClick}
                    className="bg-yellow-500 text-black px-6 py-3 text-md tracking-widest hover:bg-yellow-400 transition-colors duration-300 w-40"
                    style={{boxShadow: '0 0 15px #ff0, 0 0 25px #ff0'}}
                >
                    업그레이드
                </button>
                 <button
                    onClick={onSettingsClick}
                    className="bg-gray-500 text-black px-6 py-3 text-md tracking-widest hover:bg-gray-400 transition-colors duration-300 w-40"
                    style={{boxShadow: '0 0 15px #ccc, 0 0 25px #ccc'}}
                >
                    설정
                </button>
            </div>

            {selectedQuestTitle && (
                <div className="mt-2 p-3 border-2 border-purple-500 bg-black bg-opacity-40 rounded-lg w-80">
                    <p className="text-xs text-gray-400 mb-1">진행 중인 퀘스트:</p>
                    <p className="text-md text-purple-400">{selectedQuestTitle}</p>
                </div>
            )}

            {deviceType === DeviceType.DESKTOP && (
                <div className="mt-6 text-xs text-gray-400 leading-relaxed max-w-lg px-4">
                    <p className="font-bold text-lg text-cyan-300 mb-2">조작법</p>
                    <p>A/D 또는 ←/→: 이동</p>
                    <p>스페이스바: 발사</p>
                    <p>Shift: 스킬</p>
                </div>
            )}
        </div>
    );
};