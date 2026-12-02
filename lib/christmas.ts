/**
 * True when the given date (UTC) falls inside the app's Christmas window:
 * December 1-31 or January 1-10 (inclusive). The window is evaluated in UTC
 * so it does not drift with the server's local timezone.
 */
export function isChristmasSeason(date: Date = new Date()): boolean {
    const month = date.getUTCMonth(); // 0 = January
    const day = date.getUTCDate();
    if (month === 11) return true; // December
    if (month === 0) return day <= 10; // January 1-10
    return false;
}
