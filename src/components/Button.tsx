import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'destructive';
  disabled?: boolean;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  disabled = false,
  className = ''
}) => {
  const baseClasses = `
    px-6 py-3 rounded-md font-medium text-sm
    transition-all duration-fast ease-in-out
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  const variantClasses = {
    primary: `
      bg-primary text-white hover:bg-blue-700 
      focus:ring-2 focus:ring-primary focus:ring-offset-2
    `,
    secondary: `
      bg-gray-100 text-text-primary hover:bg-gray-200
      focus:ring-2 focus:ring-gray-300 focus:ring-offset-2
    `,
    destructive: `
      bg-red-600 text-white hover:bg-red-700
      focus:ring-2 focus:ring-red-500 focus:ring-offset-2
    `
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;