import React from 'react';
import { AlertCircle } from 'lucide-react';

const ErrorMessage = ({ message }) => {
  return (
    <div className="error-container">
      <AlertCircle size={24} />
      <p>{message}</p>
    </div>
  );
};

export default ErrorMessage;
