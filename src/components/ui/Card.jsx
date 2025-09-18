import React from 'react';

export const Card = ({ children, className, ...props }) => {
  const baseClasses = 'bg-white rounded-lg shadow-md p-6';
  const combinedClasses = `${baseClasses} ${className || ''}`;

  return (
    <div className={combinedClasses} {...props}>
      {children}
    </div>
  );
};