import React from 'react';
import './FormInput.css';

function FormInput({ label, type = 'text', value, onChange, error }) {
  return (
    <div className="form-input-container">
      {/* The label text displayed above the input field */}
      <label className="form-input-label">{label}</label>
      
      {/* The actual input field */}
      <input
        className={`form-input-field ${error ? 'error' : ''}`}  // Dynamically add the 'error' class if an error message exists to trigger the red border in CSS
        type={type}                                             // The type of input (e.g., 'text', 'password', 'email')
        value={value}                                           // The current typed value (from state)
        onChange={onChange}                                     // The function that updates the state on every keystroke
      />
      
      {/* The error area - rendered only if the 'error' variable contains text */}
      {error && (
        <span className="form-input-error-text">{error}</span>
      )}
    </div>
  );
}

export default FormInput;