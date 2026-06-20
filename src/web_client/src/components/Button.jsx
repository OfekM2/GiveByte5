import React from 'react';
import './Button.css';

function Button({ children, onClick, type = 'button', variant = 'primary', size = '', disabled = false }) {
  return (
    <button
      className={`custom-button ${variant} ${size}`.trim()}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;