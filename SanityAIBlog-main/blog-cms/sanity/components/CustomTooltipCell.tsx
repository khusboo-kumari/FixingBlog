import React from 'react';
import '../styles/tooltip.css';

interface CustomTooltipCellProps {
  value: string;
  field: string;
  children: React.ReactNode;
}

export function CustomTooltipCell({ value, field, children }: CustomTooltipCellProps) {
  if (!value) return <>{children}</>;

  return (
    <div className="sanity-tooltip">
      <div className="truncate">{children}</div>
      <div className="tooltip-content">
        <div className="tooltip-title">
          {field.charAt(0).toUpperCase() + field.slice(1)}
        </div>
        <div className="tooltip-text">
          {value}
        </div>
      </div>
    </div>
  );
} 