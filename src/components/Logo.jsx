import React from 'react';

function Logo({ width = '100px' }) {
  return (
    <div style={{ width }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-blue-600 w-full h-auto"
      >
        <circle cx="32" cy="32" r="30" stroke="#3B82F6" strokeWidth="4"/>
        <path d="M20 32 L32 20 L44 32 L32 44 Z" fill="#3B82F6"/>
      </svg>
    </div>
  );
}

export default Logo;
