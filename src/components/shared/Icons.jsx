const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export const SunIcon = ({
  className = "h-5 w-5",
}) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
  </svg>
);

export const MoonIcon = ({
  className = "h-5 w-5",
}) => (
  <svg {...base} className={className}>
    <path d="M20.8 14.2A8.8 8.8 0 0 1 9.8 3.2 9 9 0 1 0 20.8 14.2Z" />
  </svg>
);

export const CloudSunIcon = ({
  className = "h-6 w-6",
}) => (
  <svg {...base} className={className}>
    <path d="M12 3v2m-6.4.6 1.4 1.4M3 13h2m12-6.4-1.4 1.4" />
    <circle cx="12" cy="11" r="3.5" />
    <path d="M7.5 19h10a3.5 3.5 0 0 0 .2-7 5.2 5.2 0 0 0-9.9 1.4A2.8 2.8 0 0 0 7.5 19Z" />
  </svg>
);

export const SearchIcon = ({
  className = "h-5 w-5",
}) => (
  <svg {...base} className={className}>
    <circle cx="10.8" cy="10.8" r="6.8" />
    <path d="m16 16 5 5" />
  </svg>
);

export const DropletsIcon = ({
  className = "h-5 w-5",
}) => (
  <svg {...base} className={className}>
    <path d="M12 3s-6 6.2-6 11a6 6 0 0 0 12 0c0-4.8-6-11-6-11Z" />
    <path d="M9 15a3 3 0 0 0 3 3" />
  </svg>
);

export const WindIcon = ({
  className = "h-5 w-5",
}) => (
  <svg {...base} className={className}>
    <path d="M3 8h12a2.5 2.5 0 1 0-2.5-2.5M2 12h17a2.5 2.5 0 1 1-2.5 2.5M4 16h7" />
  </svg>
);

export const MapPinIcon = ({
  className = "h-4 w-4",
}) => (
  <svg {...base} className={className}>
    <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

export const StarIcon = ({
  filled = false,
  className = "h-5 w-5",
}) => (
  <svg
    {...base}
    className={className}
    fill={filled ? "currentColor" : "none"}
  >
    <path d="m12 2.8 2.8 5.7 6.3.9-4.55 4.43 1.08 6.27L12 17.15l-5.63 2.95 1.08-6.27L2.9 9.4l6.3-.92L12 2.8Z" />
  </svg>
);

export const TrashIcon = ({
  className = "h-4 w-4",
}) => (
  <svg {...base} className={className}>
    <path d="M3 6h18M8 6V4h8v2m2 0-.8 14H6.8L6 6m4 4v6m4-6v6" />
  </svg>
);

export const RefreshIcon = ({
  className = "h-4 w-4",
}) => (
  <svg {...base} className={className}>
    <path d="M20 7v5h-5M4 17v-5h5" />
    <path d="M5.6 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.4-3" />
  </svg>
);

export const CloudIcon = ({
  className = "h-5 w-5",
}) => (
  <svg {...base} className={className}>
    <path d="M7 18h10a4 4 0 0 0 .3-8A6 6 0 0 0 6 11.5 3.3 3.3 0 0 0 7 18Z" />
  </svg>
);