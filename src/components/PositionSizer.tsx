import React, { useState } from 'react';
import InputGroup from './InputGroup';
import Button from './Button';
import { usePaymentContext } from '../hooks/usePaymentContext';

const PositionSizer: React.FC = () => {
  const [accountBalance, setAccountBalance] = useState('');
  const [riskPercentage, setRiskPercentage] = useState('');
  const [entryPrice, setEntryPrice] = useState('');
  const [stopLoss, setStopLoss] = useState('');
  const [result, setResult] = useState<any>(null);
  const [paid, setPaid] = useState(false);

  const { createSession } = usePaymentContext();

  const calculatePositionSize = () => {
    const balance = parseFloat(accountBalance);
    const riskPct = parseFloat(riskPercentage);
    const entry = parseFloat(entryPrice);
    const stop = parseFloat(stopLoss);

    if (!balance || !riskPct || !entry || !stop) return;

    const riskAmount = balance * (riskPct / 100);
    const riskPerUnit = Math.abs(entry - stop);
    const positionSize = riskAmount / riskPerUnit;
    const positionValue = positionSize * entry;

    setResult({
      riskAmount: riskAmount.toFixed(2),
      positionSize: positionSize.toFixed(4),
      positionValue: positionValue.toFixed(2),
      riskPerUnit: riskPerUnit.toFixed(2)
    });
  };

  const handleCalculate = async () => {
    try {
      await createSession();
      setPaid(true);
      calculatePositionSize();
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-4">
        <InputGroup
          label="Account Balance"
          value={accountBalance}
          onChange={setAccountBalance}
          type="number"
          variant="withLabel"
          prefix="$"
        />

        <InputGroup
          label="Risk Percentage"
          value={riskPercentage}
          onChange={setRiskPercentage}
          type="number"
          variant="withLabel"
          suffix="%"
        />

        <InputGroup
          label="Entry Price"
          value={entryPrice}
          onChange={setEntryPrice}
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
      </div>

      <Button 
        onClick={handleCalculate}
        className="w-full"
        disabled={!accountBalance || !riskPercentage || !entryPrice || !stopLoss}
      >
        Calculate Position Size ($0.10)
      </Button>

      {paid && result && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg space-y-3">
          <h3 className="text-heading text-text-primary">Calculation Results</h3>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-text-secondary">Risk Amount:</span>
              <p className="font-semibold text-red-600">${result.riskAmount}</p>
            </div>
            <div>
              <span className="text-text-secondary">Position Size:</span>
              <p className="font-semibold">{result.positionSize} units</p>
            </div>
            <div>
              <span className="text-text-secondary">Position Value:</span>
              <p className="font-semibold">${result.positionValue}</p>
            </div>
            <div>
              <span className="text-text-secondary">Risk per Unit:</span>
              <p className="font-semibold">${result.riskPerUnit}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PositionSizer;