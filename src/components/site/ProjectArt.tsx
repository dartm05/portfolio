/** Generic generative artwork used when a project has no image yet. */
export function ProjectArt({ variant }: { variant: number }) {
  const v = variant % 4;
  return (
    <svg className="h-full w-full" viewBox="0 0 420 240" fill="none" aria-hidden="true">
      {v === 0 && (
        <>
          <path d="M0 175 Q105 90 210 155 T420 130" stroke="#EA862B" strokeWidth="1.6" />
          <path d="M0 150 Q115 65 220 135 T420 105" stroke="#EA862B" strokeOpacity="0.7" strokeWidth="1.3" />
          <path d="M0 125 Q125 45 230 115 T420 85" stroke="#D4A853" strokeOpacity="0.55" strokeWidth="1.1" />
          <path d="M0 200 Q95 125 205 180 T420 160" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1.2" />
          <path d="M70 240 L170 40 M150 240 L230 40 M230 240 L290 40 M310 240 L350 40" stroke="#2B2017" strokeWidth="1" />
          <circle cx="210" cy="155" r="4" fill="#38BDF8" />
          <circle cx="105" cy="118" r="4" fill="#EA862B" />
        </>
      )}
      {v === 1 && (
        <>
          <line x1="70" y1="70" x2="200" y2="60" stroke="#523F2D" strokeWidth="1.5" />
          <line x1="70" y1="160" x2="200" y2="120" stroke="#38BDF8" strokeWidth="1.5" />
          <line x1="200" y1="120" x2="340" y2="120" stroke="#EA862B" strokeWidth="2" />
          <circle cx="70" cy="70" r="10" fill="#1F1711" stroke="#EA862B" strokeWidth="2" />
          <circle cx="70" cy="160" r="10" fill="#1F1711" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="200" cy="120" r="12" fill="#1F1711" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="340" cy="120" r="14" fill="#3D2109" stroke="#EA862B" strokeWidth="2" />
        </>
      )}
      {v === 2 && (
        <>
          <rect x="65" y="55" width="90" height="44" rx="4" fill="#1F1711" stroke="#EA862B" strokeWidth="1.8" />
          <rect x="265" y="55" width="90" height="44" rx="4" fill="#1F1711" stroke="#38BDF8" strokeWidth="1.8" />
          <rect x="165" y="145" width="90" height="44" rx="4" fill="#1F1711" stroke="#D4A853" strokeWidth="1.8" />
          <path d="M155 77 H265 M110 99 L185 145 M310 99 L235 145" stroke="#523F2D" strokeWidth="1.5" />
        </>
      )}
      {v === 3 && (
        <>
          <path d="M0 120 C70 40, 140 200, 210 120 C280 40, 350 200, 420 120" stroke="#EA862B" strokeWidth="2" />
          <path d="M0 120 C70 70, 140 170, 210 120 C280 70, 350 170, 420 120" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="210" cy="120" r="6" fill="#38BDF8" />
        </>
      )}
    </svg>
  );
}
