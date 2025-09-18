import React from 'react';

export const Input = ({ icon: Icon, ...props }) => {
  return (
    <div className="relative flex items-center w-full">
      {Icon && (
        <span className="absolute left-3 text-gray-400">
          <Icon className="h-5 w-5" />
        </span>
      )}
      <input
        className={`w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
          Icon ? 'pl-10' : ''
        }`}
        {...props}
      />
    </div>
  );
};