import React from 'react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  onClick,
}) => {
  return (
    <div
      data-interactive="true"
      onClick={onClick}
      className={`editorial-card ${onClick ? 'editorial-card--clickable' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
