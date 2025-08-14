import React from 'react';
import type { Ending } from '../types';

interface EndingScreenProps {
    score: number;
    ending: Ending;
    onGoToMenu: () => void;
}

export const EndingScreen: React.FC<EndingScreenProps> = ({ score, ending, onGoToMenu }) => {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center text-center text-white p-8 animate-fadeIn">
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-fadeIn { animation: fadeIn 1s ease-in forwards; }
            `}</style>
            <h1 className="text-6xl text-yellow-400 mb-4" style={{textShadow: '0 0 10px #ff0, 0 0 20px #ff0'}}>
                승리!
            </h1>
            <h2 className="text-2xl text-cyan-300 mb-8">{ending.title}</h2>
            
            <p className="max-w-xl text-lg leading-relaxed text-gray-300 mb-10">{ending.story}</p>

            <p className="text-3xl mb-4">최종 점수</p>
            <p className="text-5xl text-yellow-400 mb-12" style={{textShadow: '0 0 10px #ff0'}}>
                {score}
            </p>

            <button
                onClick={onGoToMenu}
                className="bg-cyan-400 text-black px-8 py-4 text-2xl tracking-widest hover:bg-cyan-300 transition-colors duration-300 animate-pulse w-64"
                style={{boxShadow: '0 0 15px #0ff, 0 0 25px #0ff'}}
            >
                메인 메뉴로
            </button>
        </div>
    );
};
