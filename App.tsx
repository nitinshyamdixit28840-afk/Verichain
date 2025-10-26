import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import StorePanel from './components/StorePanel';
import RetrievePanel from './components/RetrievePanel';
import AdminPanel from './components/AdminPanel';
import TransactionFeed from './components/TransactionFeed';
import { Tabs } from './components/ui/Tabs';
import type { StoredContent, Transaction } from './types';
import { mockBlockchainService } from './services/mockBlockchainService';
import { BlockchainAnimation } from './components/BlockchainAnimation';

type View = 'store' | 'retrieve' | 'admin';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('store');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [latestStoredContent, setLatestStoredContent] = useState<StoredContent | null>(null);
  const [showBlockchainAnimation, setShowBlockchainAnimation] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const newTx = mockBlockchainService.generateFakeTransaction();
      setTransactions(prev => [newTx, ...prev.slice(0, 49)]);
      
      setTimeout(() => {
        setTransactions(prev => prev.map(tx => tx.id === newTx.id ? {...tx, status: 'CONFIRMED'} : tx));
      }, Math.random() * 5000 + 3000);

    }, 7000);

    // Initial dummy transactions
    setTransactions(Array.from({ length: 5 }).map(() => mockBlockchainService.generateFakeTransaction(true)));

    return () => clearInterval(interval);
  }, []);

  const handleStoreContent = (tx: Transaction, content: StoredContent) => {
    setTransactions(prev => [tx, ...prev]);
    setLatestStoredContent(content);
    setTimeout(() => {
        setTransactions(prev => prev.map(t => t.id === tx.id ? {...t, status: 'CONFIRMED'} : t));
        setShowBlockchainAnimation(true);
        setTimeout(() => {
            setShowBlockchainAnimation(false);
        }, 5000);
    }, 4500);
  };
  
  const TABS = [
    { id: 'store' as View, label: 'Store Content' },
    { id: 'retrieve' as View, label: 'Retrieve & Verify' },
    { id: 'admin' as View, label: 'Admin Panel' },
  ];

  const renderActiveView = () => {
    switch (activeView) {
      case 'store':
        return <StorePanel onStore={handleStoreContent} latestStoredContent={latestStoredContent} />;
      case 'retrieve':
        return <RetrievePanel />;
      case 'admin':
        return <AdminPanel />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-dark font-sans">
      {showBlockchainAnimation && <BlockchainAnimation />}
      <Header />
      <main className="p-4 md:p-8 flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto">
        <div className="lg:w-2/3 w-full">
          <Tabs tabs={TABS} activeTab={activeView} setActiveTab={setActiveView} />
          <div className="mt-6">
            {renderActiveView()}
          </div>
        </div>
        <aside className="lg:w-1/3 w-full">
          <TransactionFeed transactions={transactions} />
        </aside>
      </main>
      <footer className="text-center p-4 text-gray-text text-sm">
        <p>VeriChain Ledger Interface &copy; 2024. This is a simulated application for demonstration purposes.</p>
      </footer>
    </div>
  );
};

export default App;