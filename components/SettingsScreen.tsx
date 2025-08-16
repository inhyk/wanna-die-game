import React from 'react';

interface SettingsScreenProps {
    onBack: () => void;
    sensitivity: number;
    onSensitivityChange: (value: number) => void;
    onSave: () => void;
    onLoad: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ onBack, sensitivity, onSensitivityChange, onSave, onLoad }) => {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center text-center text-white p-8">
            <h1 className="text-4xl md:text-5xl text-gray-400 mb-10" style={{ textShadow: '0 0 10px #fff' }}>
                설정
            </h1>

            <div className="w-full max-w-md bg-black bg-opacity-60 border-2 border-gray-700 rounded-lg p-6 mb-8">
                <label htmlFor="sensitivity" className="block text-2xl text-cyan-300 mb-4">
                    이동 감도: <span className="text-yellow-400">{(sensitivity * 100).toFixed(0)}%</span>
                </label>
                <input
                    id="sensitivity"
                    type="range"
                    min="0.1"
                    max="2"
                    step="0.05"
                    value={sensitivity}
                    onChange={(e) => onSensitivityChange(parseFloat(e.target.value))}
                    className="w-full h-3 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
            </div>

            <div className="flex flex-col items-center gap-6">
                 <button
                    onClick={onSave}
                    className="bg-green-500 text-black px-8 py-4 text-xl tracking-widest hover:bg-green-400 transition-colors duration-300 w-64"
                    style={{boxShadow: '0 0 15px #0f0, 0 0 25px #0f0'}}
                >
                    저장
                </button>
                <button
                    onClick={onLoad}
                    className="bg-blue-500 text-black px-8 py-4 text-xl tracking-widest hover:bg-blue-400 transition-colors duration-300 w-64"
                    style={{boxShadow: '0 0 15px #00f, 0 0 25px #00f'}}
                >
                    불러오기
                </button>
                <button
                    onClick={onBack}
                    className="bg-cyan-400 text-black px-8 py-4 text-xl tracking-widest hover:bg-cyan-300 transition-colors duration-300 w-64"
                    style={{ boxShadow: '0 0 15px #0ff, 0 0 25px #0ff' }}
                >
                    메뉴로 돌아가기
                </button>
            </div>
        </div>
    );
};