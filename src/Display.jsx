import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TriangleSvg from './components/TriangleSvg.jsx';
import { parseTrianglePoints, buildTriangleLayout } from './utils/geometry.js';

function Display() {
  const [trianglePoints, setTrianglePoints] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedPoints = sessionStorage.getItem('trianglePoints');
    if (storedPoints) {
      setTrianglePoints(JSON.parse(storedPoints));
    } else {
      navigate('/');
    }
  }, [navigate]);

  const getTrianglePathAndCenter = () => {
    if (!trianglePoints) return null;

    const points = parseTrianglePoints(trianglePoints);
    return buildTriangleLayout(points);
  };

  const goBack = () => {
    navigate('/');
  };

  if (!trianglePoints) {
    return <div>Loading...</div>;
  }

  const triangleData = getTrianglePathAndCenter();

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Triangle Display</h1>

      <TriangleSvg
        triangleData={triangleData}
        originalPoints={trianglePoints}
      />

      <div>
        <button
          onClick={goBack}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
          }}
        >
          Back to Inputs
        </button>
      </div>
    </div>
  );
}

export default Display;
