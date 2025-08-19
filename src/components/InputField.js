import React from 'react';

const InputFields = ({ label, type, name, placeholder, value, onChange, required = false, isPurpleLabel = true }) => {
  return (
    <div className="mb-6">
      <label 
        htmlFor={name} 
        className={`${isPurpleLabel ? 'text-purple-600' : 'text-gray-500'} text-sm mb-1 block`}
      >
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full px-4 py-3 border-b border-gray-300 focus:outline-none focus:border-purple-500 placeholder-gray-400"
        required={required}
      />
    </div>
  );
};

export default InputFields;