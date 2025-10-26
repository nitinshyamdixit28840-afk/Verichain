
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, id, ...props }) => {
  return (
    <div className="w-full">
      {label && <label htmlFor={id} className="block text-sm font-medium text-gray-text mb-2">{label}</label>}
      <input
        id={id}
        className="w-full bg-gray-light border border-gray-light rounded-md px-4 py-2.5 text-white placeholder-gray-text focus:outline-none focus:ring-2 focus:ring-brand-secondary focus:border-transparent transition-colors"
        {...props}
      />
    </div>
  );
};
