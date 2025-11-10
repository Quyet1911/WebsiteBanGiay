import React from 'react';
import { MdDone } from '@icons/index';

function Toast({ show, message = "Sửa sản phẩm thành công!" }) {
    return (
        <div
            className="d-flex align-items-center px-4 py-3 position-fixed top-0 end-0 mt-3 me-3 shadow-lg" 
            role="alert"
            style={{
                zIndex: 1080,
                transition: 'transform 0.5s ease-out',
                transform: show ? 'translateX(0)' : 'translateX(110%)',
                
                // --- CÁC THAY ĐỔI STYLE ---
                backgroundColor: '#28a745',
                color: 'white',            
                border: 'none',
                borderRadius: '8px',        
                gap: '10px'                 
                // --- KẾT THÚC THAY ĐỔI ---
            }}
        >
            {/* --- ICON --- */}
            <MdDone size={24} />
            
            <strong className="fw-bold">{message}</strong>
        </div>
    );
}

export default Toast;