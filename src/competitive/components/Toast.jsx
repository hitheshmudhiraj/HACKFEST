import React, { useEffect } from 'react';
import './Toast.css';

const Toast = ({ message, visible, onClose }) => {
    useEffect(() => {
        if (visible) {
            const timer = setTimeout(() => {
                onClose();
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [visible, onClose]);

    if (!visible) return null;

    return (
        <div className="cp-toast">
            <div className="cp-toast-icon">✨</div>
            <div className="cp-toast-content">{message}</div>
        </div>
    );
};

export default Toast;
