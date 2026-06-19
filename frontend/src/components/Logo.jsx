import { Link } from 'react-router-dom';
import { BRAND } from '../constants/brand';

function HouseIcon({ color = '#668D8D', size = 36 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="brand-logo__icon"
    >
      <path
        d="M24 6L6 20V42H42V20L24 6Z"
        fill={color}
      />
      <rect x="34" y="10" width="4" height="10" fill={color} />
    </svg>
  );
}

export default function Logo({ variant = 'default', linked = true, size = 'md' }) {
  const isLight = variant === 'light';
  const color = isLight ? '#FFFFFF' : '#668D8D';
  const iconSize = size === 'lg' ? 44 : 36;

  const content = (
    <span className={`brand-logo brand-logo--${size}`}>
      <HouseIcon color={color} size={iconSize} />
      <span
        className="brand-logo__name"
        style={{ color }}
      >
        {BRAND.name}
      </span>
    </span>
  );

  if (linked) {
    return (
      <Link to="/" className="brand-logo-link text-decoration-none">
        {content}
      </Link>
    );
  }

  return content;
}
