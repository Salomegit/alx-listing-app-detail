import React from 'react';

interface PillProps {
  label: string;
  isActive?: boolean;
  onClick?: (label: string) => void;
  className?: string;
}

const Pill: React.FC<PillProps> = ({ 
  label, 
  isActive = false, 
  onClick, 
  className = "" 
}) => {
  const handleClick = () => {
    if (onClick) {
      onClick(label);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`
        px-4 py-2 rounded-full border text-sm font-medium transition-colors
        ${isActive 
          ? 'bg-blue-600 text-white border-blue-600' 
          : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
        }
        ${className}
      `}
    >
      {label}
    </button>
  );
};

export default Pill;