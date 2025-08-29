import React, { useState } from 'react';
import InputGroup from './InputGroup';
import Button from './Button';
import { usePaymentContext } from '../hooks/usePaymentContext';

const RiskRewardCalculator: React.FC = () => {
  const [entryPrice, setEntryPrice] = useState('');
  const [exitPrice, setExitPrice] = useState('');
  const [tradeSize, setTradeSize] = useState('');
  const [stopLoss, setStopLoss] = useState('');
  const [result, setResult] = useState<any>(null);
  const [paid, setPaid] = useState(false);

  const { createSession } = usePaymentContext();

  const calculateRiskReward = () => {
    const entry = parseFloat(entryPrice);
    const exit = parseFloat(exitPrice);
    const size = parseFloat(tradeSize);
    const stop = parseFloat(stopLoss);

    if (!entry || !exit || !size || !stop) return;

    const potentialProfit = (exit - entry) * size;
    const potentialLoss = (entry - stop) * size;
    const riskRewardRatio = Math.abs(potentialProfit / potentialLoss);

    setResult({
      potentialProfit: potentialProfit.toFixed(2),
      potentialLoss: potentialLoss.toFixed(2),
      riskRewardRatio: riskRewardRatio.toFixed(2),
      profitPercentage: ((exit - entry) / entry * 100).toFixed(2),
      lossPercentage: ((entry - stop) / entry * 100).toFixed(2)
    });
  };

  const handleCalculate = async () => {
    try {
      await createSession();
      setPaid(true);
      calculateRiskReward();
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-4">
        <InputGroup
          label="Entry Price"
          value={entryPrice}
          onChange={setEntryPrice}
          type="number"
          variant="withLabel"
          prefix="$"
        />

        <InputGroup
          label="Exit Price (Take Profit)"
          value={exitPrice}
          onChange={setExitPrice}
          type="number"
          variant="withLabel"
          prefix="$"
        />

        <InputGroup
          label="Stop Loss Price"
          value={stopLoss}
          onChange={setStopLoss}
          type="number"
          variant="withLabel"
          prefix="$"
        />

        <InputGroup
          label="Trade Size (Units)"
          value={tradeSize}
          onChange={setTradeSize}
          type="number"
          variant="withLabel"
        />
      </div>

      <Button 
        onClick={handleCalculate}
        className="w-full"
        disabled={!entryPrice || !exitPrice || !tradeSize || !stopLoss}
      >
        Calculate Risk/Reward ($0.10)
      </Button>

      {paid && result && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg space-y-3">
          <h3 className="text-heading text-text-primary">Calculation Results</h3>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-text-secondary">Potential Profit:</span>
              <p className="font-semibold text-green-600">${result.potentialProfit}</p>
            </div>
            <div>
              <span className="text-text-secondary">Potential Loss:</span>
              <p className="font-semibold text-red-600">${result.potentialLoss}</p>
            </div>
            <div>
              <span className="text-text-secondary">Risk/Reward Ratio:</span>
              <p className="font-semibold">1:{result.riskRewardRatio}</p>
            </div>
            <div>
              <span className="text-text-secondary">Profit %:</span>
              <p className="font-semibold text-green-600">{result.profitPercentage}%</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RiskRewardCalculator;