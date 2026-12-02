/**
 * Decorative Christmas pieces. They are plain markup with no client state,
 * so they can be rendered from server layouts or from the client sidebar.
 * Every piece is aria-hidden: none of it carries information.
 */

/** A string of twinkling bulbs. Colours and delays come from CSS. */
export function ChristmasLights({ bulbs = 12 }: { bulbs?: number }) {
    return (
        <div className="seasonal-lights" aria-hidden="true">
            {Array.from({ length: bulbs }, (_, index) => (
                <span key={index} />
            ))}
        </div>
    );
}

/**
 * A few falling flakes. `full` stretches the fall to the viewport height for
 * page backgrounds; the default is a short accent for a content header.
 */
export function ChristmasSnow({ full = false }: { full?: boolean }) {
    return (
        <div
            className={`seasonal-snow${full ? " seasonal-snow--full" : ""}`}
            aria-hidden="true"
        >
            {Array.from({ length: 8 }, (_, index) => (
                <span key={index} />
            ))}
        </div>
    );
}
