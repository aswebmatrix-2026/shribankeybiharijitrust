export default function Logo({ size = 56 }: { size?: number }) {
  const petals = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" role="img" aria-label="Shri Bankey Bihari Trust logo">
      <defs>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F5E08A" />
          <stop offset=".5" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#A77B28" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="57" fill="#211713" stroke="url(#goldGrad)" strokeWidth="2" />
      <circle cx="60" cy="60" r="49" fill="none" stroke="url(#goldGrad)" strokeWidth=".7" strokeDasharray="2 3" />
      {petals.map((a) => (
        <ellipse key={a} cx="60" cy="36" rx="6" ry="12" fill="url(#goldGrad)" opacity=".85" transform={`rotate(${a} 60 60)`} />
      ))}
      <path d="M46 86 V64 L60 52 L74 64 V86 Z" fill="#581D17" stroke="url(#goldGrad)" strokeWidth="1.5" />
      <path d="M52 86 V68 M60 86 V66 M68 86 V68" stroke="url(#goldGrad)" strokeWidth="1.2" />
      <line x1="42" y1="88" x2="78" y2="88" stroke="url(#goldGrad)" strokeWidth="2" />
    </svg>
  );
}
