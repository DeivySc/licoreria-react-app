import React from 'react';

export const Button = ({ children, variant = 'primary', ...props }) => {
  const baseClasses = 'font-semibold py-2 px-4 rounded-md transition-colors duration-200';
  
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
    ghost: 'bg-transparent text-gray-600 hover:bg-gray-100',
  };

  const className = `${baseClasses} ${variants[variant]} ${props.className || ''}`;

  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
};