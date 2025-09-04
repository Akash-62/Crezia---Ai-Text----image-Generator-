
import React from 'react';

interface IconProps extends React.SVGProps<SVGSVGElement> {}

const SparklesIcon: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="m12 3-1.9 4.8-4.8 1.9 4.8 1.9 1.9 4.8 1.9-4.8 4.8-1.9-4.8-1.9Z" />
    <path d="M5 22v-5" />
    <path d="M19 22v-5" />
    <path d="M3 15h4" />
    <path d="M17 15h4" />
  </svg>
);

export default SparklesIcon;
