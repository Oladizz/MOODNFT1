import React, { useState, useEffect } from 'react';

interface ConnectWalletModalProps {
    onClose: () => void;
    onConnected: () => void;
}

type ConnectionStatus = 'INITIALIZING' | 'AWAITING_SIGNATURE' | 'CONNECTED';

const StatusInfo = {
    INITIALIZING: {
        text: 'Initializing Connection...',
        spinner: true,
    },
    AWAITING_SIGNATURE: {
        text: 'Awaiting signature from wallet...',
        spinner: true,
    },
    CONNECTED: {
        text: 'Wallet Connected!',
        spinner: false,
    },
};

const ConnectWalletModal: React.FC<ConnectWalletModalProps> = ({ onClose, onConnected }) => {
    const [status, setStatus] = useState<ConnectionStatus>('INITIALIZING');

    useEffect(() => {
        const timer1 = setTimeout(() => {
            setStatus('AWAITING_SIGNATURE');
        }, 1500);

        const timer2 = setTimeout(() => {
            setStatus('CONNECTED');
        }, 3000);

        const timer3 = setTimeout(() => {
            onConnected();
        }, 4000);

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
            clearTimeout(timer3);
        };
    }, [onConnected]);

    // Close modal on escape key press
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in"
            role="dialog"
            aria-modal="true"
            aria-labelledby="connect-wallet-title"
        >
            <div
                className="glass-effect rounded-2xl shadow-2xl w-full max-w-sm m-4 text-center p-8 relative"
            >
                <h3 id="connect-wallet-title" className="text-2xl font-bold mt-4 text-white font-display">
                    Connecting Wallet
                </h3>
                <p className="text-gray-400 mt-2 text-sm">Follow the prompts in your wallet.</p>

                <div className="my-8 flex flex-col items-center justify-center min-h-[80px]">
                    {StatusInfo[status].spinner ? (
                        <div className="w-10 h-10 border-4 border-dashed rounded-full animate-spin border-cyan-400"></div>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    )}
                    <p className="mt-4 text-cyan-300 font-mono text-sm">{StatusInfo[status].text}</p>
                </div>
            </div>
        </div>
    );
};

export default ConnectWalletModal;