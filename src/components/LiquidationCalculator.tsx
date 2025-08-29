import React, { useState } from 'react';
import InputGroup from './InputGroup';
import Button from './Button';
import { usePaymentContext } from '../hooks/usePaymentContext';

const LiquidationCalculator: React.FC = () => {
  const [entryPrice, setEntryPrice] = useState('');
  const [leverage, setLeverage] = useState('');
  const [margin, setMargin] = useState('');
  const [positionType, setPositionType] = useState<'long' | 'short'>('long');
  const [result, setResult] = useState<any>(null);
  const [paid, setPaid] = useState(false);

  const { createSession } = usePaymentContext();

  const calculateLiquidation = () => {
    const entry = parseFloat(entryPrice);
    const lev = parseFloat(leverage);
    const marginAmount = parseFloat(margin);

    if (!entry || !lev || !marginAmount) return;

    let liquidationPrice;
    
    if (positionType === 'long') {
      // For long positions: liquidation occurs when price drops
      liquidationPrice = entry * (1 - 1/lev);
    } else {
      // For short positions: liquidation occurs when price rises
      liquidationPrice = entry * (1 + 1/lev);
    }

    const distanceToLiquidation = Math.abs(entry - liquidationPrice);
    const liquidationPercentage = (distanceToLiquidation / entry) * 100;

    setResult({
      liquidationPrice: liquidationPrice.toFixed(2),
      distanceToLiquidation: distanceToLiquidation.toFixed(2),
      liquidationPercentage: liquidationPercentage.toFixed(2),
      positionSize: (marginAmount * lev).toFixed(2)
    });
  };

  const handleCalculate = async () => {
    try {
      await createSession();
      setPaid(true);
      calculateLiquidation();
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Position Type
          </label>
          <div className="flex space-x-2">
            <button
              onClick={() => setPositionType('long')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-fast ${
                positionType === 'long'
                  ? 'bg-green-100 text-green-800 border border-green-300'
                  : 'bg-gray-100 text-text-secondary'
              }`}
            >
              Long
            </button>
            <button
              onClick={() => setPositionType('short')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-fast ${
                positionType === 'short'
                  ? 'bg-red-100 text-red-800 border border-red-300'
                  : 'bg-gray-100 text-text-secondary'
              }`}
            >
              Short
            </button>
          </div>
        </div>

        <InputGroup
          label="Entry Price"
          value={entryPrice}
          onChange={setEntryPrice}
          type="number"
          variant="withLabel"
          prefix="$"
        />

        <InputGroup
          label="Leverage"
          value={leverage}
          onChange={setLeverage}
          type="number"
          variant="withLabel"
          suffix="x"
        />

        <InputGroup
          label="Margin Amount"
          value={margin}
          onChange={setMargin}
          type="number"
          variant="withLabel"
          prefix="$"
        />
      </div>

      <Button 
        onClick={handleCalculate}
        className="w-full"
        disabled={!entryPrice || !leverage || !margin}
      >
        Calculate Liquidation Price ($0.10)
      </Button>

      {paid && result && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg space-y-3">
          <h3 className="text-heading text-text-primary">Calculation Results</h3>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-text-secondary">Liquidation Price:</span>
              <p className="font-semibold text-red-600">${result.liquidationPrice}</p>
            </div>
            <div>
              <span className="text-text-secondary">Distance to Liquidation:</span>
              <p className="font-semibold">${result.distanceToLiquidation}</p>
            </div>
            <div>
              <span className="text-text-secondary">Liquidation %:</span>
              <p className="font-semibold text-red-600">{result.liquidationPercentage}%</p>
            </div>
            <div>
              <span className="text-text-secondary">Position Size:</span>
              <p className="font-semibold">${result.positionSize}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LiquidationCalculator;