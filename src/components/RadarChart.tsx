import React from 'react';

interface RadarChartProps {
  data: number[]; // Array of 5 numbers between 0 and 100
  labels?: string[];
  size?: number;
  color?: string;
}

export default function RadarChart({
  data = [50, 50, 50, 50, 50],
  labels = ['Rest', 'Ron', 'AI', 'AI', 'Rest'],
  size = 120,
  color = 'var(--accent-primary, #6366f1)'
}: RadarChartProps) {
  const center = size / 2;
  const radius = (size / 2) - 20; // Padding for labels
  const numPoints = 5;
  const angleStep = (Math.PI * 2) / numPoints;

  // Calculate polygon points based on data
  const points = data.map((value, i) => {
    const r = (value / 100) * radius;
    // Start from top (-Math.PI / 2)
    const angle = i * angleStep - Math.PI / 2;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return `${x},${y}`;
  }).join(' ');

  // Calculate background grid (pentagons)
  const renderGrid = () => {
    return [1, 0.75, 0.5, 0.25].map((scale, index) => {
      const gridPoints = Array.from({ length: numPoints }).map((_, i) => {
        const r = radius * scale;
        const angle = i * angleStep - Math.PI / 2;
        const x = center + r * Math.cos(angle);
        const y = center + r * Math.sin(angle);
        return `${x},${y}`;
      }).join(' ');
      
      return (
        <polygon
          key={index}
          points={gridPoints}
          fill="none"
          stroke="var(--border-color, #334155)"
          strokeWidth="1"
        />
      );
    });
  };

  // Calculate axes lines
  const renderAxes = () => {
    return Array.from({ length: numPoints }).map((_, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const x = center + radius * Math.cos(angle);
      const y = center + radius * Math.sin(angle);
      return (
        <line
          key={i}
          x1={center}
          y1={center}
          x2={x}
          y2={y}
          stroke="var(--border-color, #334155)"
          strokeWidth="1"
        />
      );
    });
  };

  // Calculate label positions
  const renderLabels = () => {
    return labels.map((label, i) => {
      const labelRadius = radius + 12;
      const angle = i * angleStep - Math.PI / 2;
      const x = center + labelRadius * Math.cos(angle);
      const y = center + labelRadius * Math.sin(angle);
      
      // Adjust text anchor based on x position
      let textAnchor = 'middle';
      if (Math.abs(x - center) > 10) {
        textAnchor = x > center ? 'start' : 'end';
      }

      return (
        <text
          key={i}
          x={x}
          y={y}
          textAnchor={textAnchor}
          alignmentBaseline="middle"
          fontSize="10"
          fill="var(--text-primary, #f8fafc)"
          fontWeight="600"
        >
          {label}
        </text>
      );
    });
  };

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {renderGrid()}
      {renderAxes()}
      <polygon
        points={points}
        fill={color}
        fillOpacity="0.4"
        stroke={color}
        strokeWidth="2"
      />
      {renderLabels()}
    </svg>
  );
}
