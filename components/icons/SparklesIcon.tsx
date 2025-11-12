
import React from 'react';

export function SparklesIcon(props: React.SVGProps<SVGSVGElement>): React.JSX.Element {
  return (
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
      <path d="M12 3a6 6 0 0 0-6 6 6 6 0 0 0 6 6 6 6 0 0 0 6-6 6 6 0 0 0-6-6z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
      <path d="m3.4 11.6 2.8-2.8" />
      <path d="m17.8 8.8 2.8-2.8" />
      <path d="M3.4 12.4 6.2 15" />
      <path d="m17.8 15.2 2.8 2.8" />
    </svg>
  );
}
