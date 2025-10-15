import type { SVGProps } from 'react';

export function DiamondIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12.4 2.899a2 2 0 0 0-3.1 0l-7.6 9.3a2 2 0 0 0 .3 2.9l8.4 6.9a2 2 0 0 0 2.5 0l8.4-6.9a2 2 0 0 0 .3-2.9l-7.6-9.3Z" />
      <path d="m12 7.8 2.8 3.4" />
      <path d="m8.4 11.2 3.6-3.4" />
      <path d="m10 13.2-1 1.2" />
      <path d="m14 13.2 1 1.2" />
      <path d="m12 22-1-1" />
      <path d="M13 21 4.6 12.2" />
      <path d="m19.4 12.2-8.2 8.8" />
    </svg>
  );
}
