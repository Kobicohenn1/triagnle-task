import React from 'react';

function getUnitVector(from, to) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  return { x: dx / len, y: dy / len };
}

function buildAngleArcPath(vertex, adjA, adjB, radius) {
  const dirA = getUnitVector(vertex, adjA);
  const dirB = getUnitVector(vertex, adjB);

  const start = {
    x: vertex.x + dirA.x * radius,
    y: vertex.y + dirA.y * radius,
  };
  const end = { x: vertex.x + dirB.x * radius, y: vertex.y + dirB.y * radius };

  const midDir = { x: dirA.x + dirB.x, y: dirA.y + dirB.y };
  const midLen = Math.hypot(midDir.x, midDir.y) || 1;
  const normMid = { x: midDir.x / midLen, y: midDir.y / midLen };
  const control = {
    x: vertex.x + normMid.x * radius * 0.8,
    y: vertex.y + normMid.y * radius * 0.8,
  };

  return `M ${start.x} ${start.y} Q ${control.x} ${control.y} ${end.x} ${end.y}`;
}

function TriangleSvg({ triangleData, originalPoints }) {
  return (
    <div
      style={{
        display: 'inline-block',
        border: '2px solid #000',
        margin: '20px',
      }}
    >
      <svg width="800" height="800" style={{ display: 'block' }}>
        {/* Triangle */}
        <path
          d={triangleData.pathData}
          fill="lightblue"
          stroke="blue"
          strokeWidth="2"
        />

        {/* Vertices */}
        {triangleData.transformedPoints.map((point, index) => (
          <circle key={index} cx={point.x} cy={point.y} r="4" fill="red" />
        ))}

        {/* Coordinate Labels */}
        {triangleData.transformedPoints.map((point, index) => (
          <text
            key={index}
            x={point.x + 10}
            y={point.y - 10}
            fontSize="12"
            fill="black"
          >
            ({originalPoints[`x${index + 1}`]},{' '}
            {originalPoints[`y${index + 1}`]})
          </text>
        ))}

        {/* Angle Labels */}
        {triangleData.transformedPoints.map((point, index) => {
          const centroid = {
            x:
              (triangleData.transformedPoints[0].x +
                triangleData.transformedPoints[1].x +
                triangleData.transformedPoints[2].x) /
              3,
            y:
              (triangleData.transformedPoints[0].y +
                triangleData.transformedPoints[1].y +
                triangleData.transformedPoints[2].y) /
              3,
          };

          const angleTextX = point.x + (centroid.x - point.x) * 0.3;
          const angleTextY = point.y + (centroid.y - point.y) * 0.3;

          return (
            <text
              key={`angle-${index}`}
              x={angleTextX}
              y={angleTextY}
              fontSize="14"
              fill="darkred"
              fontWeight="bold"
              textAnchor="middle"
            >
              {triangleData.angles[index]}°
            </text>
          );
        })}

        {/* Angle arcs (small curved markers inside each angle) */}
        {triangleData.transformedPoints.map((vertex, index) => {
          const prev = triangleData.transformedPoints[(index + 2) % 3];
          const next = triangleData.transformedPoints[(index + 1) % 3];

          const distPrev = Math.hypot(vertex.x - prev.x, vertex.y - prev.y);
          const distNext = Math.hypot(vertex.x - next.x, vertex.y - next.y);
          const base = Math.min(distPrev, distNext);
          const radius = Math.max(10, Math.min(30, base * 0.15));

          const d = buildAngleArcPath(vertex, prev, next, radius);
          return (
            <path
              key={`arc-${index}`}
              d={d}
              fill="none"
              stroke="#8B0000"
              strokeWidth="2"
            />
          );
        })}
      </svg>
    </div>
  );
}

export default TriangleSvg;
