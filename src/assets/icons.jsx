export const SearchIcon = () => (
  <svg width="16" height="16" fill="none" stroke="#8a8a8a">
    <circle cx="7" cy="7" r="5" />
    <line x1="11" y1="11" x2="15" y2="15" />
  </svg>
);

export const ActionIcon = () => (
  <svg width="16" height="16" stroke="#9ca3af">
    <circle cx="8" cy="8" r="6" fill="none" />
    <line x1="5" y1="5" x2="11" y2="11" />
  </svg>
);
export const DeleteIcon = ({ size = 16, color = '#9CA3AF' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="9" />
    <line x1="8" y1="8" x2="16" y2="16" />
  </svg>
);



