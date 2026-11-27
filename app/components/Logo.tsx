export function LogoMark({ className = '', size }: { className?: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Oye Assurance logo"
      className={className}
    >
      <path
        d="M30.2 11.2A15 15 0 1 0 35 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M12.5 20.5l6.2 6.2L36 8.5"
        fill="none"
        stroke="#1DE9B6"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
