import React from "react";

const Spinner = () => (
  <div style={{
    padding: '30px', textAlign: 'center'
  }}>
    <div style={{
      display: 'inline-block',
      border: '4px solid #d1e7dd',
      borderTop: '4px solid #198754',
      borderRadius: '50%',
      width: '32px',
      height: '32px',
      animation: 'spin 1s linear infinite'
    }} />
    <style>{`
      @keyframes spin {
        0% { transform: rotate(0deg);}
        100% { transform: rotate(360deg);}
      }
    `}</style>
    <div style={{marginTop: 16}}>Loading fertilizer data...</div>
  </div>
);

export default Spinner;
