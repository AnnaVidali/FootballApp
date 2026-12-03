/**
 * Seasonal illustrations. They are aria-hidden decoration only, so they can
 * be rendered from server components or client components alike.
 */

type IconProps = { className?: string };

/** A friendly snowman, used on the auth pages. */
export function Snowman({ className = "" }: IconProps) {
    return (
        <svg
            viewBox="0 0 120 170"
            className={className}
            aria-hidden="true"
            focusable="false"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <ellipse cx="60" cy="162" rx="36" ry="6" fill="#bfdbfe" opacity="0.55" />
            <circle cx="60" cy="130" r="29" fill="#f8fafc" stroke="#bfdbfe" strokeWidth="2" />
            <circle cx="60" cy="92" r="23" fill="#f8fafc" stroke="#bfdbfe" strokeWidth="2" />
            <circle cx="60" cy="60" r="18" fill="#f8fafc" stroke="#bfdbfe" strokeWidth="2" />
            <path d="M37 88 20 76M83 88l17-12" stroke="#92400e" strokeWidth="3" strokeLinecap="round" />
            <path d="M36 92 21 99M84 92l15 7" stroke="#92400e" strokeWidth="3" strokeLinecap="round" />
            <path d="M44 76c9 4 23 4 32 0l-3 7c-8 3-18 3-26 0z" fill="#dc2626" />
            <path d="M72 82l4 16-6 2-5-15z" fill="#16a34a" />
            <rect x="43" y="45" width="34" height="6" rx="3" fill="#111827" />
            <rect x="44" y="42" width="32" height="4" rx="2" fill="#dc2626" />
            <path d="M51 42V31c0-2.2 1.8-4 4-4h10c2.2 0 4 1.8 4 4v11z" fill="#111827" />
            <circle cx="54" cy="57" r="2.2" fill="#111827" />
            <circle cx="66" cy="57" r="2.2" fill="#111827" />
            <path d="M60 63l12 4-12 4z" fill="#f97316" />
            <path d="M53 69c3 3 11 3 14 0" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
            <circle cx="60" cy="89" r="2" fill="#111827" />
            <circle cx="60" cy="99" r="2" fill="#111827" />
        </svg>
    );
}

/** A decorated tree for the dashboard welcome header. */
export function ChristmasTree({ className = "" }: IconProps) {
    return (
        <svg
            viewBox="0 0 120 160"
            className={className}
            aria-hidden="true"
            focusable="false"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <ellipse cx="60" cy="153" rx="30" ry="5" fill="#bbf7d0" opacity="0.5" />
            <rect x="53" y="130" width="14" height="21" rx="2" fill="#92400e" />
            <path d="M60 78 104 136H16z" fill="#15803d" />
            <path d="M60 46 96 100H24z" fill="#16a34a" />
            <path d="M60 20 88 68H32z" fill="#22c55e" />
            <path d="M18 136h84" stroke="#e0f2fe" strokeWidth="4" strokeLinecap="round" />
            <path d="M25 100h70" stroke="#e0f2fe" strokeWidth="4" strokeLinecap="round" />
            <path d="M33 68h54" stroke="#e0f2fe" strokeWidth="4" strokeLinecap="round" />
            <circle cx="46" cy="122" r="4" fill="#dc2626" />
            <circle cx="72" cy="124" r="4" fill="#f59e0b" />
            <circle cx="60" cy="108" r="3.5" fill="#38bdf8" />
            <circle cx="46" cy="90" r="3.5" fill="#f59e0b" />
            <circle cx="72" cy="88" r="3.5" fill="#dc2626" />
            <circle cx="60" cy="58" r="3" fill="#38bdf8" />
            <path
                d="M60 8l4.2 9.2 10 1.4-7.3 7 1.8 10-8.7-4.7-8.7 4.7 1.8-10-7.3-7 10-1.4z"
                fill="#facc15"
                stroke="#eab308"
                strokeWidth="1"
            />
        </svg>
    );
}

/** A small hat pinned to the top-left of each roster name. */
export function SantaHat({ className = "" }: IconProps) {
    return (
        <svg
            viewBox="0 0 64 44"
            className={className}
            aria-hidden="true"
            focusable="false"
            fill="none"
            stroke="#111827"
            strokeWidth="2.4"
            strokeLinejoin="round"
            strokeLinecap="round"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path d="M7 33C9 18 21 6 37 6c9 0 16 4 20 11-8-2-15 1-20 7-4 5-5 8-5 10z" fill="#dc2626" />
            <circle cx="55" cy="14" r="5" fill="#f8fafc" />
            <rect x="3" y="30" width="45" height="10" rx="5" fill="#f8fafc" />
        </svg>
    );
}

/** Rudolf, for the events page. */
export function Rudolf({ className = "" }: IconProps) {
    return (
        <svg
            viewBox="0 0 120 120"
            className={className}
            aria-hidden="true"
            focusable="false"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M44 38C38 28 31 24 24 25M44 38c-2-11-8-17-15-19M76 38c6-10 13-14 20-13M76 38c2-11 8-17 15-19"
                stroke="#92400e"
                strokeWidth="4"
                strokeLinecap="round"
            />
            <ellipse cx="30" cy="58" rx="9" ry="15" transform="rotate(-25 30 58)" fill="#b45309" />
            <ellipse cx="90" cy="58" rx="9" ry="15" transform="rotate(25 90 58)" fill="#b45309" />
            <ellipse cx="60" cy="68" rx="27" ry="29" fill="#b45309" />
            <ellipse cx="60" cy="84" rx="16" ry="12" fill="#d97706" />
            <circle cx="50" cy="62" r="3" fill="#111827" />
            <circle cx="70" cy="62" r="3" fill="#111827" />
            <circle cx="60" cy="82" r="6" fill="#dc2626" />
            <circle cx="58" cy="80" r="2" fill="#fca5a5" opacity="0.85" />
        </svg>
    );
}
