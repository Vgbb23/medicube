import React from 'react';

interface MedicubeLogoProps {
  className?: string;
}

const MedicubeLogo: React.FC<MedicubeLogoProps> = ({ className = '' }) => {
  return (
    <img
      src="/medicube-logo.png"
      alt="medicube"
      className={`w-auto object-contain ${className}`}
      draggable={false}
    />
  );
};

export default MedicubeLogo;
