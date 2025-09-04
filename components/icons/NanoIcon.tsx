
import React from 'react';

interface IconProps extends React.SVGProps<SVGSVGElement> {}

const NanoIcon: React.FC<IconProps> = (props) => (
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
    <path d="M6.13 21.63 3 21l1.63-3.13" />
    <path d="M12.3 21.63 10 21l1.13-2.13" />
    <path d="M18.47 21.63 17 21l.63-1.13" />
    <path d="M21.63 18.47 21 17l1.13-.63" />
    <path d="M21.63 12.3 21 10l2.13-1.13" />
    <path d="M21.63 6.13 21 3l3.13 1.63" />
    <path d="m14 7-8.5 8.5a2.12 2.12 0 1 0 3 3L17 10" />
    <path d="m16 5 3 3" />
  </svg>
);

export default NanoIcon;
