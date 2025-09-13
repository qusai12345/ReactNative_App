import React from 'react';

const Images = () => (
    <div style={{ textAlign: 'center' }}>
        <img 
            src={`${process.env.PUBLIC_URL}/Billion.jpg`} 
            alt="BILLION" 
            style={{ width: '500px', height: '500px' }}
        />
    </div>
);

export default Images;

