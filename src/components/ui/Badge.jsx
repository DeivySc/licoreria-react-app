import React from 'react';

export const Badge = ({ children, variant, ...props }) => {
  const baseClasses = 'inline-block px-3 py-1 text-xs font-semibold rounded-full';

  const variants = {
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    error: 'bg-red-100 text-red-800',
  };

  const combinedClasses = `${baseClasses} ${variants[variant]}`;

  return (
    <span className={combinedClasses} {...props}>
      {children}
    </span>
  );
};