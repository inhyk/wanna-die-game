import React, { useState, useEffect } from 'react';

interface NotificationProps {
    message: string | null;
}

export const Notification: React.FC<NotificationProps> = ({ message }) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (message) {
            setVisible(true);
            const timer = setTimeout(() => {
                setVisible(false);
            }, 2500); // Should be slightly less than the timeout in App.tsx
            return () => clearTimeout(timer);
        } else {
            setVisible(false);
        }
    }, [message]);

    if (!message) {
        return null;
    }

    return (
        <div 
            className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0'}`}
        >
            <div 
                className="text-4xl text-center text-yellow-300 p-6 bg-black bg-opacity-50 rounded-xl border-2 border-yellow-400"
                style={{ textShadow: '0 0 10px #ff0, 0 0 20px #ff0' }}
            >
                {message}
            </div>
        </div>
    );
};