export function Landscape() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 320"
      preserveAspectRatio="xMidYMid slice"
      className="h-[clamp(13rem,30vw,19rem)] w-full rounded-2xl"
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#ae5861" />
          <stop offset=".55" stopColor="#ff9966" />
          <stop offset="1" stopColor="#ffdc95" />
        </linearGradient>
        <path
          id="fir"
          d="M0 0 -9 22 -5 21 -14 39 -8 37 -18 56 -2 53 -2 64 2 64 2 53 18 56 8 37 14 39 5 21 9 22Z"
        />
      </defs>
      <rect width="1000" height="320" fill="url(#sky)" />
      <circle cx="554" cy="149" r="86" fill="#ffedb1" />
      <path
        fill="#ca6660"
        d="M0 120 167 65 278 139 350 112 514 208 694 139 721 145 860 67 1000 99V320H0Z"
      />
      <path
        fill="#874b5b"
        d="M0 79 121 152 230 133 316 205 410 171 540 225 662 157 725 177 910 105 1000 181V320H0Z"
      />
      <path
        fill="#503c55"
        d="M0 143 195 216 310 192 470 237 610 251 830 172 1000 134V320H0Z"
      />
      <path fill="#f6a573" d="M399 236H686L596 249 665 263 405 283 526 254Z" />
      <path
        stroke="#ffedb1"
        strokeWidth="3"
        d="M525 241h70m-80 5h43m-14 9h37m-72 7h54"
      />
      <g fill="#1e293a">
        <path d="M0 167Q230 225 442 276L611 298Q739 233 1000 187V320H0Z" />
        <use href="#fir" transform="translate(136 76) scale(2.4)" />
        <use href="#fir" transform="translate(188 144) scale(1.7)" />
        <use href="#fir" transform="translate(316 165) scale(1.6)" />
        <use href="#fir" transform="translate(354 208)" />
        <use href="#fir" transform="translate(729 180) scale(1.6)" />
        <use href="#fir" transform="translate(792 129) scale(2)" />
        <use href="#fir" transform="translate(858 82) scale(2.7)" />
      </g>
      <path
        fill="none"
        stroke="#503c55"
        strokeWidth="3"
        d="M386 73q10 0 16 8 6-8 16-8m-8-21q7 0 11 6 4-6 11-6"
      />
    </svg>
  );
}
