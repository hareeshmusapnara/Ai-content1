import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M8 8.5v3.45a3.05 3.05 0 0 0 3.05 3.05h0a3.05 3.05 0 0 0 3.05-3.05V10.5" />
      <path d="M16 15.5v-3.45a3.05 3.05 0 0 0-3.05-3.05h0a3.05 3.05 0 0 0-3.05 3.05V13.5" />
      <circle cx="12" cy="12" r="10" />
    </svg>
  ),
};
