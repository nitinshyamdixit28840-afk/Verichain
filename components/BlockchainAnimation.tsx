import React from 'react';
import { ShieldCheckIcon } from './icons/ShieldCheckIcon';

export const BlockchainAnimation: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-gray-dark/80 backdrop-blur-md z-50 flex flex-col items-center justify-center animate-fade-in overflow-hidden">
      <h1 
        className="absolute top-10 text-2xl font-mono text-brand-secondary/90 tracking-widest animate-text-glow"
        style={{ animationDelay: '2200ms', animationDuration: '3s' }}
      >
        divit dixit
      </h1>

      <div className="relative w-64 h-64 flex items-center justify-center">
        {/* Expanding Rings */}
        <div 
          className="absolute rounded-full border-2 border-brand-primary animate-ring-expand" 
          style={{ width: '100%', height: '100%' }}
        />
        <div 
          className="absolute rounded-full border-2 border-brand-primary/70 animate-ring-expand" 
          style={{ width: '100%', height: '100%', animationDelay: '0.4s' }}
        />
        <div 
          className="absolute rounded-full border-2 border-brand-primary/40 animate-ring-expand" 
          style={{ width: '100%', height: '100%', animationDelay: '0.8s' }}
        />
        
        {/* Central Icon */}
        <div className="relative z-10 animate-icon-scale-in" style={{ animationDelay: '1.5s' }}>
           <ShieldCheckIcon className="w-24 h-24 text-brand-primary animate-pulse-glow" style={{ animationDelay: '2s' }}/>
        </div>
      </div>

      <p 
        className="mt-8 text-xl font-semibold text-white animate-fade-in-up"
        style={{ animationDelay: '2.5s' }}
      >
        Transaction Confirmed & Stored on Chain
      </p>
    </div>
  );
};