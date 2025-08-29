import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Calculator, TrendingUp, AlertTriangle } from 'lucide-react';
import Header from './components/Header';
import Tabs from './components/Tabs';
import RiskRewardCalculator from './components/RiskRewardCalculator';
import PositionSizer from './components/PositionSizer';
import LiquidationCalculator from './components/LiquidationCalculator';
import Card from './components/Card';

const calculatorTypes = [
  {
    id: 'risk-reward',
    label: 'Risk/Reward',
    icon: TrendingUp,
    component: RiskRewardCalculator
  },
  {
    id: 'position-size',
    label: 'Position Size',
    icon: Calculator,
    component: PositionSizer
  },
  {
    id: 'liquidation',
    label: 'Liquidation',
    icon: AlertTriangle,
    component: LiquidationCalculator
  }
];

function App() {
  const [activeCalculator, setActiveCalculator] = useState('risk-reward');

  const ActiveComponent = calculatorTypes.find(calc => calc.id === activeCalculator)?.component || RiskRewardCalculator;

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      
      <main className="max-w-xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-display text-text-primary mb-4">
            TradeCalc
          </h1>
          <p className="text-body text-text-secondary">
            Calculate your crypto trades in seconds
          </p>
        </div>

        <Card className="mb-6">
          <Tabs
            tabs={calculatorTypes.map(calc => ({
              id: calc.id,
              label: calc.label,
              icon: calc.icon
            }))}
            activeTab={activeCalculator}
            onTabChange={setActiveCalculator}
          />
        </Card>

        <Card>
          <ActiveComponent />
        </Card>

        <div className="text-center mt-6">
          <p className="text-caption text-text-secondary">
            Each calculation costs $0.10 • Connect wallet to continue
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;