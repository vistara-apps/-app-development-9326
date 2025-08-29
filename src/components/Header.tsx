import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const Header: React.FC = () => {
  return (
    <header className="bg-surface shadow-card border-b border-gray-200">
      <div className="max-w-xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <span className="text-white font-bold text-sm">T</span>
          </div>
          <span className="text-heading text-text-primary">TradeCalc</span>
        </div>
        <ConnectButton />
      </div>
    </header>
  );
};

export default Header;