import React from 'react';
import * as C from '../constants';
import type { Quest } from '../types';

interface QuestsScreenProps {
    onSelect: (questId: string) => void;
    onBack: () => void;
}

export const QuestsScreen: React.FC<QuestsScreenProps> = ({ onSelect, onBack }) => {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center text-center text-white p-8 animate-fadeIn">
             <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-fadeIn { animation: fadeIn 0.3s ease-out forwards; }
                
                /* Custom Scrollbar for Quest List */
                .quest-scrollbar::-webkit-scrollbar {
                    width: 8px;
                }
                .quest-scrollbar::-webkit-scrollbar-track {
                    background: rgba(0,0,0,0.5);
                    border-radius: 4px;
                }
                .quest-scrollbar::-webkit-scrollbar-thumb {
                    background-color: #a855f7; /* purple-600 */
                    border-radius: 4px;
                }
                .quest-scrollbar::-webkit-scrollbar-thumb:hover {
                    background-color: #c084fc; /* purple-400 */
                }
                .quest-scrollbar {
                   scrollbar-width: thin;
                   scrollbar-color: #a855f7 rgba(0,0,0,0.5);
                }
            `}</style>
            <h1 className="text-4xl md:text-5xl text-purple-400 mb-8" style={{ textShadow: '0 0 10px #a0f, 0 0 20px #a0f' }}>
                퀘스트 선택
            </h1>

            <div className="w-full max-w-md space-y-4 mb-8 max-h-[60vh] overflow-y-auto pr-2 quest-scrollbar">
                {C.QUEST_LIST.map((quest) => (
                    <div key={quest.id} className="flex items-center justify-between p-4 bg-black bg-opacity-60 border-2 border-purple-800 rounded-lg">
                        <div className="text-left">
                            <h3 className="text-xl text-purple-300">{quest.title}</h3>
                            <p className="text-sm text-gray-400">{quest.description}</p>
                            <p className="text-md text-yellow-400 mt-1">보상: {quest.reward} 점 <span className="text-cyan-400">+ {quest.creditReward}C</span></p>
                        </div>
                        <button
                            onClick={() => onSelect(quest.id)}
                            className="bg-purple-600 text-black px-6 py-2 text-md tracking-widest hover:bg-purple-500 transition-colors duration-300"
                            style={{ boxShadow: '0 0 10px #a0f' }}
                        >
                            선택
                        </button>
                    </div>
                ))}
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