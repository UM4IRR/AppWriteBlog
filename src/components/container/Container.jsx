import React from 'react';

/**
 * Container component
 * Wraps content in a centered, responsive layout
 * Props:
 *  - children: React nodes to display inside the container
 *  - className: optional additional Tailwind CSS classes
 */
function Container({ children, className = '' }) {
  return (
    <div className={`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

export default Container;
