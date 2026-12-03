/**
 * Decorative Christmas pieces. They are plain markup with no client state,
 * so they can be rendered from server layouts or from client components.
 * Every piece is aria-hidden: none of it carries information.
 */

/**
 * A string of bulbs strung across the top edge, each hanging from its own
 * short wire. Colours, drop lengths and delays all come from CSS.
 */
export function ChristmasGarland({ bulbs = 16 }: { bulbs?: number }) {
    return (
        <div className="seasonal-garland" aria-hidden="true">
            {Array.from({ length: bulbs }, (_, index) => (
                <span key={index} />
            ))}
        </div>
    );
}

/**
 * Falling flakes. `full` stretches the fall to the viewport height for page
 * backgrounds; the default is a short accent for a content header.
 *
 * Positions, sizes and timings are deterministic so the server and client
 * render the same markup. White flakes carry a soft blue glow so they stay
 * visible on the light auth and dashboard backgrounds.
 */
export function ChristmasSnow({
    full = false,
    flakes,
    className = "",
}: {
    full?: boolean;
    flakes?: number;
    className?: string;
}) {
    const count = flakes ?? (full ? 18 : 12);

    return (
        <div
            className={`seasonal-snow${full ? " seasonal-snow--full" : ""}${
                className ? ` ${className}` : ""
            }`}
            aria-hidden="true"
        >
            {Array.from({ length: count }, (_, index) => {
                const size = 4 + ((index * 7) % 5);
                return (
                    <span
                        key={index}
                        style={{
                            left: `${(index * 53 + 3) % 100}%`,
                            width: `${size}px`,
                            height: `${size}px`,
                            animationDelay: `-${0.8 + ((index * 1.3) % 7)}s`,
                            animationDuration: `${6 + (index % 4)}s`,
                        }}
                    />
                );
            })}
        </div>
    );
}
