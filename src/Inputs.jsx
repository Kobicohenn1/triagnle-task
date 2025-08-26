import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Inputs() {
  const [points, setPoints] = useState({
    x1: '',
    y1: '',
    x2: '',
    y2: '',
    x3: '',
    y3: '',
  });
  const navigate = useNavigate();

  const handleInputChange = (field, value) => {
    setPoints({ ...points, [field]: value });
  };

  const handleSubmit = () => {
    // Store triangle data in sessionStorage for the display page
    sessionStorage.setItem('trianglePoints', JSON.stringify(points));
    navigate('/display');
  };

  const isFormValid = () => {
    return Object.values(points).every((value) => value !== '');
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Triangle Inputs</h1>
      <p>Enter coordinates for the triangle vertices:</p>

      <div style={{ marginBottom: '20px' }}>
        <h3>Point 1:</h3>
        <input
          type="number"
          placeholder="x1"
          value={points.x1}
          onChange={(e) => handleInputChange('x1', e.target.value)}
          style={{ margin: '5px', padding: '8px' }}
        />
        <input
          type="number"
          placeholder="y1"
          value={points.y1}
          onChange={(e) => handleInputChange('y1', e.target.value)}
          style={{ margin: '5px', padding: '8px' }}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>Point 2:</h3>
        <input
          type="number"
          placeholder="x2"
          value={points.x2}
          onChange={(e) => handleInputChange('x2', e.target.value)}
          style={{ margin: '5px', padding: '8px' }}
        />
        <input
          type="number"
          placeholder="y2"
          value={points.y2}
          onChange={(e) => handleInputChange('y2', e.target.value)}
          style={{ margin: '5px', padding: '8px' }}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>Point 3:</h3>
        <input
          type="number"
          placeholder="x3"
          value={points.x3}
          onChange={(e) => handleInputChange('x3', e.target.value)}
          style={{ margin: '5px', padding: '8px' }}
        />
        <input
          type="number"
          placeholder="y3"
          value={points.y3}
          onChange={(e) => handleInputChange('y3', e.target.value)}
          style={{ margin: '5px', padding: '8px' }}
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={!isFormValid()}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          backgroundColor: isFormValid() ? '#007bff' : '#ccc',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: isFormValid() ? 'pointer' : 'not-allowed',
        }}
      >
        Show Triangle
      </button>
    </div>
  );
}

export default Inputs;
