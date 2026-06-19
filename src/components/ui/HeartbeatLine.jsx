export default function HeartbeatLine({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 60"
      className={`w-full max-w-md ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 30 L40 30 L50 10 L60 50 L70 30 L120 30 L130 15 L140 45 L150 30 L200 30 L210 5 L220 55 L230 30 L280 30 L290 20 L300 40 L310 30 L360 30 L400 30"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="heartbeat-line opacity-80"
      />
    </svg>
  );
}
