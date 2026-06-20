import React, { useState, useRef } from 'react';
import './FormInput.css';
import Button from './Button';

const ImageUploader = ({ onImageReady }) => {
    // Stores the Base64 string to render the image preview instantly
    const [previewImage, setPreviewImage] = useState(null);
    // Stores validation error messages
    const [error, setError] = useState('');
    
    // A reference to target the hidden file input element in the DOM
    const fileInputRef = useRef(null);

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        setError(''); // Reset previous errors

        if (file) {
            // Validation: Ensure the selected file is an image type
            if (!file.type.startsWith('image/')) {
                setError('Please select a valid image file.');
                return;
            }

            // Instantiate the browser's native FileReader API
            const reader = new FileReader();

            // Event handler that triggers when the file reading operation is complete
            reader.onloadend = () => {
                const base64Result = reader.result;
                
                // Update local state to render the UI preview
                setPreviewImage(base64Result);
                
                // Pass the processed Base64 string up to the parent component
                onImageReady(base64Result);
            };

            // Execute the read operation, converting the file to a Base64 Data URL
            reader.readAsDataURL(file);
        }
    };

    // Programmatically triggers a click on the hidden file input
    const handleButtonClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    return (
        <div className="form-input-container">
            <label className="form-input-label">
                Picture
            </label>
            
            {/* Custom styled button matching the global UI language */}
            <Button 
                type="button" 
                variant="secondary" 
                onClick={handleButtonClick}
            >
                Choose Image
            </Button>

            {/* Native file input element - completely hidden from the UI */}
            <input 
                type="file" 
                accept="image/*" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                style={{ display: 'none' }} 
            />

            {/* Validation error display using global form input error class */}
            {error && (
                <span className="form-input-error-text">
                    {error}
                </span>
            )}

            {/* Dynamic image preview - renders only if previewImage state is populated */}
            {previewImage && (
                <div className="preview-container" style={{ marginTop: '15px' }}>
                    <img 
                        src={previewImage} 
                        alt="Profile Preview" 
                        style={{ 
                            width: '100px', 
                            height: '100px', 
                            objectFit: 'cover', 
                            borderRadius: '50%',
                            border: '2px solid #009DE0' // Primary brand color border matching focused inputs
                        }} 
                    />
                </div>
            )}
        </div>
    );
};

export default ImageUploader;