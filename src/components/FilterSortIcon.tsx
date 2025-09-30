import React from 'react';

const FilterSortIcon: React.FC<{ size?: number; color?: string }> = ({ size = 20, color = '#222' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="7" width="16" height="2" rx="1" fill={color} />
    <rect x="7" y="11" width="10" height="2" rx="1" fill={color} />
    <rect x="10" y="15" width="4" height="2" rx="1" fill={color} />
  </svg>
);

export default FilterSortIcon;
