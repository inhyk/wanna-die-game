import React from 'react';

interface PauseScreenProps {
    onResume: () => void;
    onGoToMenu: () => void;
}

export const PauseScreen: React.FC<PauseScreenProps> = ({ onResume, onGoToMenu }) => {
    return (
        <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center z-30 animate-fadeIn">
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-fadeIn { animation: fadeIn 0.2s ease-out forwards; }
            `}</style>
            <h1 className="text-6xl text-cyan-400 mb-12" style={{textShadow: '0 0 10px #0ff, 0 0 20px #0ff'}}>
                일시정지
            </h1>
            <div className="flex flex-col items-center gap-6">
                <button
                    onClick={onResume}
                    className="bg-cyan-400 text-black px-8 py-4 text-2xl tracking-widest hover:bg-cyan-300 transition-colors duration-300 animate-pulse w-64"
                    style={{boxShadow: '0 0 15px #0ff, 0 0 25px #0ff'}}
                >
                    계속하기
                </button>
                <button
                    onClick={onGoToMenu}
                    className="bg-yellow-400 text-black px-8 py-4 text-xl tracking-widest hover:bg-yellow-300 transition-colors duration-300 w-64"
                    style={{boxShadow: '0 0 15px #ff0, 0 0 25px #ff0'}}
                >
                    메뉴로 가기
                </button>
            </div>
        </div>
    );
};
