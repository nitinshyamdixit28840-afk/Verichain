
import React from 'react';
import { APP_NAME, CHAIN_NAME } from '../constants';
import { CubeIcon } from './icons/CubeIcon';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-medium border-b border-gray-light sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <CubeIcon className="w-8 h-8 text-brand-primary" />
            <h1 className="text-xl font-bold text-white">{APP_NAME}</h1>
          </div>
          <div className="flex items-center space-x-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-primary"></span>
            </span>
            <span className="text-sm text-gray-text">{CHAIN_NAME}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
