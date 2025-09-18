import React from 'react';

export const Select = ({ children, ...props }) => {
  return (
    <select
      className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-700"
      {...props}
    >
      {children}
    </select>
  );
};