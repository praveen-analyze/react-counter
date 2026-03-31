import React, { useState } from 'react';

function Countercomp() {
  const [count, setCount] = useState(0);

 
  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  function reset() {
    setCount(0);
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '2.5rem 1rem', fontFamily: 'sans-serif' }}>
      <div style={{
        background: '#fff',
        border: '1px solid #e5e5e5',
        borderRadius: '12px',
        padding: '2.5rem 2rem',
        width: '100%',
        maxWidth: '340px',
        textAlign: 'center'
      }}>

        <p style={{ fontSize: '13px', color: '#888', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '1rem' }}>
          Counter
        </p>

        <div style={{ background: '#f5f5f5', borderRadius: '8px', padding: '1.25rem', marginBottom: '1rem' }}>
          <div style={{ fontSize: '72px', fontWeight: '500', lineHeight: 1, color: count === 0 ? '#A32D2D' : '#111' }}>
            {count}
          </div>
        </div>

        {count === 0 && (
          <div style={{
            fontSize: '12px',
            color: '#A32D2D',
            background: '#FCEBEB',
            borderRadius: '8px',
            padding: '6px 12px',
            marginBottom: '1.25rem'
          }}>
            Minimum limit reached
          </div>
        )}

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '0.75rem' }}>
          
          <button
            onClick={decrement}  
            disabled={count === 0}
            style={{
              width: '56px', height: '56px',
              borderRadius: '50%',
              border: '1px solid #F09595',
              background: '#FCEBEB',
              color: '#791F1F',
              fontSize: '24px',
              fontWeight: '500',
              cursor: count === 0 ? 'not-allowed' : 'pointer',
              opacity: count === 0 ? 0.35 : 1,
            }}
          >−</button>

          <button
            onClick={increment}  
            style={{
              width: '56px', height: '56px',
              borderRadius: '50%',
              border: '1px solid #97C459',
              background: '#EAF3DE',
              color: '#27500A',
              fontSize: '24px',
              fontWeight: '500',
              cursor: 'pointer',
            }}
          >+</button>
        </div>

        <button
          onClick={reset}  
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid #ddd',
            background: '#fff',
            color: '#666',
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          Reset to zero
        </button>

      </div>
    </div>
  );
}

export default Countercomp;