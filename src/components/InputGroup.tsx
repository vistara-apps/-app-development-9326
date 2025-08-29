import React from 'react';

interface InputGroupProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'number';
  variant?: 'default' | 'withLabel';
  prefix?: string;
  suffix?: string;
}

const InputGroup: React.FC<InputGroupProps> = ({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  variant = 'default',
  prefix,
  suffix
}) => {
  return (
    <div className="space-y-2">
      {variant === 'withLabel' && label && (
        <label className="block text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      <div className="relative">
        {prefix && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="text-text-secondary text-sm">{prefix}</span>
          </div>
        )}
        <input
          type={type}
          placeholder={placeholder || label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`
            w-full px-4 py-3 rounded-md border border-gray-200 
            focus:ring-2 focus:ring-primary focus:border-transparent
            transition-all duration-fast ease-in-out
            text-body text-text-primary
            ${prefix ? 'pl-10' : ''}
            ${suffix ? 'pr-10' : ''}
          `}
        />
        {suffix && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <span className="text-text-secondary text-sm">{suffix}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default InputGroup;