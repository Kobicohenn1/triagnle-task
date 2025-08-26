// Geometry utility functions for triangle calculations

export function parseTrianglePoints(rawPoints) {
  const { x1, y1, x2, y2, x3, y3 } = rawPoints;
  return [
    { x: parseFloat(x1), y: parseFloat(y1) },
    { x: parseFloat(x2), y: parseFloat(y2) },
    { x: parseFloat(x3), y: parseFloat(y3) },
  ];
}

export function calculateAngleDegrees(pointA, pointB, pointC) {
  const vectorBA = { x: pointA.x - pointB.x, y: pointA.y - pointB.y };
  const vectorBC = { x: pointC.x - pointB.x, y: pointC.y - pointB.y };

  const dotProduct = vectorBA.x * vectorBC.x + vectorBA.y * vectorBC.y;
  const magnitudeBA = Math.sqrt(
    vectorBA.x * vectorBA.x + vectorBA.y * vectorBA.y
  );
  const magnitudeBC = Math.sqrt(
    vectorBC.x * vectorBC.x + vectorBC.y * vectorBC.y
  );

  const denominator = magnitudeBA * magnitudeBC || 1;
  const cosAngle = dotProduct / denominator;
  const clamped = Math.max(-1, Math.min(1, cosAngle));
  const angleRadians = Math.acos(clamped);
  const angleDegrees = (angleRadians * 180) / Math.PI;

  return Math.round(angleDegrees);
}

export function buildTriangleLayout(points) {
  // Bounding box
  const minX = Math.min(...points.map((p) => p.x));
  const maxX = Math.max(...points.map((p) => p.x));
  const minY = Math.min(...points.map((p) => p.y));
  const maxY = Math.max(...points.map((p) => p.y));

  const width = maxX - minX;
  const height = maxY - minY;

  // Scale to fit in 700x700 with 50px margin per side inside 800x800
  const maxDimension = Math.max(width, height);
  const scale = maxDimension > 0 ? 700 / maxDimension : 1;

  // Center
  const centerX = (minX + maxX) / 2;
  const centerY = (minY + maxY) / 2;

  // Transform to 800x800 canvas centered at (400,400)
  const transformedPoints = points.map((p) => ({
    x: 400 + (p.x - centerX) * scale,
    y: 400 + (p.y - centerY) * scale,
  }));

  const pathData = `M ${transformedPoints[0].x} ${transformedPoints[0].y} L ${transformedPoints[1].x} ${transformedPoints[1].y} L ${transformedPoints[2].x} ${transformedPoints[2].y} Z`;

  const angles = [
    calculateAngleDegrees(points[1], points[0], points[2]),
    calculateAngleDegrees(points[0], points[1], points[2]),
    calculateAngleDegrees(points[0], points[2], points[1]),
  ];

  return { pathData, transformedPoints, angles };
}
