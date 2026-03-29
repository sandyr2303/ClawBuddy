const AVATAR_COLORS = [
  '#60a5fa', '#a78bfa', '#34d399', '#fb923c',
  '#818cf8', '#2dd4bf', '#f87171', '#fbbf24',
];

/** Deterministic background color for a given name string. */
export function getAvatarColor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

/** Return up to 2 initials from a full name. */
export function getInitials(name) {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}
