
import React from 'react';

interface IconProps extends React.SVGProps<SVGSVGElement> {}

const TextToVideoIcon: React.FC<IconProps> = (props) => (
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
    <path d="M7 4v16" />
    <path d="M3 8h8" />
    <path d="M14 4h6v12h-6z" />
    <path d="m14 10 7.55 4.14a1 1 0 0 1 0 1.72l-7.55 4.14" />
  </svg>
);

export default TextToVideoIcon;
