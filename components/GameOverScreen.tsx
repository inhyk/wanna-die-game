import React from 'react';

interface GameOverScreenProps {
    score: number;
    highScore: number;
    credits: number;
    onRestart: () => void;
    onGoToMenu: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, highScore, credits, onRestart, onGoToMenu }) => {
    const isNewHighScore = score > 0 && score === highScore;
    
    return (
        <div className="w-full h-full flex flex-col items-center justify-center text-center text-white p-8">
            <h1 className="text-6xl text-red-500 mb-8" style={{textShadow: '0 0 10px #f00, 0 0 20px #f00'}}>
                게임 오버
            </h1>
            <p className="text-3xl mb-4">최종 점수</p>
            <p className="text-5xl text-yellow-400 mb-2" style={{textShadow: '0 0 10px #ff0'}}>
                {score}
            </p>
            {isNewHighScore && (
                <p className="text-2xl text-green-400 animate-pulse mb-4">새로운 최고 기록!</p>
            )}
            <p className="text-xl text-gray-400 mb-10">최고 점수: {highScore}</p>

            <p className="text-2xl mb-2">보유 크레딧</p>
            <p className="text-3xl text-cyan-400 mb-12" style={{textShadow: '0 0 10px #0ff'}}>
                {credits} C
            </p>
            <div className="flex flex-col items-center gap-6">
                <button
                    onClick={() => onRestart()}
                    className="bg-cyan-400 text-black px-8 py-4 text-2xl tracking-widest hover:bg-cyan-300 transition-colors duration-300 animate-pulse w-64"
                    style={{boxShadow: '0 0 15px #0ff, 0 0 25px #0ff'}}
                >
                    다시 시작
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