const Logo = ({ width = 50, height = 50 }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Colorful splashes in background */}
      <circle cx="15" cy="25" r="8" fill="#FF6B6B" opacity="0.7">
        <animate attributeName="r" values="8;10;8" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="85" cy="30" r="6" fill="#4ECDC4" opacity="0.7">
        <animate attributeName="r" values="6;8;6" dur="2.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="20" cy="75" r="7" fill="#FFE66D" opacity="0.7">
        <animate attributeName="r" values="7;9;7" dur="2.2s" repeatCount="indefinite" />
      </circle>
      <circle cx="80" cy="70" r="9" fill="#95E1D3" opacity="0.6">
        <animate attributeName="r" values="9;11;9" dur="1.8s" repeatCount="indefinite" />
      </circle>
      <circle cx="50" cy="15" r="5" fill="#F38181" opacity="0.7">
        <animate attributeName="r" values="5;7;5" dur="2.3s" repeatCount="indefinite" />
      </circle>

      {/* Small decorative dots */}
      <circle cx="30" cy="50" r="3" fill="#A8E6CF" opacity="0.8" />
      <circle cx="70" cy="50" r="3" fill="#FFDAB9" opacity="0.8" />
      <circle cx="45" cy="85" r="3" fill="#C7CEEA" opacity="0.8" />

      {/* Spoon handle - grain texture with natural brown/tan tones */}
      <ellipse cx="50" cy="70" rx="5" ry="18" fill="#D4A574" />
      <ellipse cx="50" cy="70" rx="4" ry="17" fill="#E6BC8B" />

      {/* Grain texture lines on handle */}
      <line x1="50" y1="54" x2="50" y2="86" stroke="#B8935F" strokeWidth="0.5" opacity="0.6" />
      <line x1="48" y1="56" x2="48" y2="84" stroke="#B8935F" strokeWidth="0.5" opacity="0.4" />
      <line x1="52" y1="56" x2="52" y2="84" stroke="#B8935F" strokeWidth="0.5" opacity="0.4" />

      {/* Spoon bowl - main shape */}
      <ellipse cx="50" cy="38" rx="15" ry="20" fill="#E6BC8B" />
      <ellipse cx="50" cy="38" rx="13" ry="18" fill="#F5D5A8" />

      {/* Inner bowl depression */}
      <ellipse cx="50" cy="37" rx="10" ry="14" fill="#E6BC8B" opacity="0.3" />

      {/* Grain seeds/texture on spoon bowl */}
      <circle cx="46" cy="32" r="1.5" fill="#D4A574" opacity="0.6" />
      <circle cx="54" cy="34" r="1.5" fill="#D4A574" opacity="0.6" />
      <circle cx="50" cy="40" r="1.5" fill="#D4A574" opacity="0.6" />
      <circle cx="48" cy="44" r="1.5" fill="#D4A574" opacity="0.6" />
      <circle cx="52" cy="42" r="1.5" fill="#D4A574" opacity="0.6" />
      <circle cx="44" cy="38" r="1" fill="#D4A574" opacity="0.5" />
      <circle cx="56" cy="38" r="1" fill="#D4A574" opacity="0.5" />

      {/* Wheat grain details - small decorative elements */}
      <path
        d="M 42 30 Q 40 28 38 30"
        stroke="#C9A86A"
        strokeWidth="1"
        fill="none"
        opacity="0.7"
      />
      <path
        d="M 58 36 Q 60 34 62 36"
        stroke="#C9A86A"
        strokeWidth="1"
        fill="none"
        opacity="0.7"
      />

      {/* Highlight on spoon for dimension */}
      <ellipse cx="47" cy="33" rx="4" ry="6" fill="white" opacity="0.3" />

      {/* Colorful sparkles/energy around spoon */}
      <path d="M 35 35 L 37 37 L 35 39 L 33 37 Z" fill="#FF6B6B" opacity="0.8" />
      <path d="M 65 42 L 67 44 L 65 46 L 63 44 Z" fill="#4ECDC4" opacity="0.8" />
      <path d="M 40 55 L 41.5 56.5 L 40 58 L 38.5 56.5 Z" fill="#FFE66D" opacity="0.8" />
      <path d="M 60 55 L 61.5 56.5 L 60 58 L 58.5 56.5 Z" fill="#95E1D3" opacity="0.8" />
    </svg>
  );
};

export default Logo;
