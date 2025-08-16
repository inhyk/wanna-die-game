import React from 'react';
import { DeviceType } from '../types';

interface DeviceSelectionScreenProps {
    onSelect: (device: DeviceType) => void;
}

export const DeviceSelectionScreen: React.FC<DeviceSelectionScreenProps> = ({ onSelect }) => {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center text-center text-white p-8">
            <h1 className="text-3xl md:text-4xl text-cyan-300 mb-10" style={{textShadow: '0 0 10px #0ff'}}>
                플레이할 기기를 선택하세요
            </h1>
            <div className="flex flex-col md:flex-row gap-8">
                <button
                    onClick={() => onSelect(DeviceType.DESKTOP)}
                    className="bg-blue-500 text-black px-10 py-6 text-2xl tracking-widest hover:bg-blue-400 transition-colors duration-300 w-64"
                    style={{boxShadow: '0 0 15px #00f, 0 0 25px #00f'}}
                >
                    컴퓨터
                </button>
                <button
                    onClick={() => onSelect(DeviceType.MOBILE)}
                    className="bg-green-500 text-black px-10 py-6 text-2xl tracking-widest hover:bg-green-400 transition-colors duration-300 w-64"
                    style={{boxShadow: '0 0 15px #0f0, 0 0 25px #0f0'}}
                >
                    모바일
                </button>
            </div>
             <p className="text-sm text-gray-400 mt-12 max-w-md">
                모바일 기기에서는 화면 터치 컨트롤이 제공됩니다. 컴퓨터에서는 키보드를 사용하여 플레이합니다.
            </p>
        </div>
    );
};
