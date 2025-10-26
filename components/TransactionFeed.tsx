
import React from 'react';
import type { Transaction } from '../types';
import { Card } from './ui/Card';
import { ClockIcon } from './icons/ClockIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { CubeIcon } from './icons/CubeIcon';

const TransactionItem: React.FC<{ tx: Transaction }> = ({ tx }) => {
    const timeAgo = Math.round((Date.now() - tx.timestamp) / 1000);
    const statusClasses = {
        PENDING: {
            icon: <ClockIcon className="w-4 h-4 text-yellow-400" />,
            text: 'text-yellow-400',
            bg: 'bg-yellow-400/10'
        },
        CONFIRMED: {
            icon: <CheckCircleIcon className="w-4 h-4 text-green-400" />,
            text: 'text-green-400',
            bg: 'bg-green-400/10'
        },
        FAILED: {
            icon: <ClockIcon className="w-4 h-4 text-red-400" />,
            text: 'text-red-400',
            bg: 'bg-red-400/10'
        }
    };
    
    return (
        <div className="flex items-start space-x-4 p-4 hover:bg-gray-light/50 transition-colors">
            <div className={`p-2 rounded-full ${statusClasses[tx.status].bg}`}>
                {statusClasses[tx.status].icon}
            </div>
            <div className="flex-1">
                <div className="flex justify-between items-center text-sm">
                    <p className="font-semibold text-white font-mono truncate">{`0x${tx.id.substring(0, 12)}...`}</p>
                    <p className="text-gray-text">{timeAgo}s ago</p>
                </div>
                <div className="flex justify-between items-center text-xs mt-1">
                    <p className="text-gray-text">Type: <span className="text-brand-primary">{tx.type}</span></p>
                    <div className="flex items-center gap-1">
                        <CubeIcon className="w-3 h-3 text-gray-text" />
                        <span className="text-gray-text">{tx.blockNumber}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

const TransactionFeed: React.FC<{ transactions: Transaction[] }> = ({ transactions }) => {
    return (
        <Card title="Live Transaction Feed" className="max-h-[800px] flex flex-col">
            <div className="flex-grow overflow-y-auto divide-y divide-gray-light -mx-6 -my-6">
                {transactions.length > 0 ? (
                    transactions.map(tx => <TransactionItem key={tx.id} tx={tx} />)
                ) : (
                    <div className="p-6 text-center text-gray-text">
                        <p>Listening for new transactions...</p>
                    </div>
                )}
            </div>
        </Card>
    );
};

export default TransactionFeed;
