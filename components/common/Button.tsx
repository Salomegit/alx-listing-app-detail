import { ButtonProps } from "@/interfaces";
import { BUTTON_VARIANTS } from '../../constants';


import React from 'react'

const Button: React.FC<ButtonProps> = ({
    children,
    onClick,
    variant = 'primary',
    size = 'md',
    disabled = false,
    className = '',
    type = 'button',
}) => {
    const baseClasses = 'font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const variantClasses = BUTTON_VARIANTS[variant];

  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : '';

  const combinedClasses = `${baseClasses} ${sizeClasses[size]} ${variantClasses} ${disabledClasses} ${className}`.trim();

  return (
    <button
        type={type}
        onClick={onClick}
        className={combinedClasses}
        disabled={disabled}
        >
    
        {children}
    </button>
  )
}

export default Button