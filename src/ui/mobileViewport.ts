/**
 * Single source of truth for the mobile HUD layout, kept in sync with the CSS query
 * `@media (max-width: 768px), (max-height: 500px) and (orientation: landscape)`.
 * Matches portrait/narrow phones & tablets (<= 768px wide) and short landscape phones (e.g. 844x390).
 */
export const MOBILE_HUD_QUERY = "(max-width: 768px), (max-height: 500px) and (orientation: landscape)";

export function isMobileHudViewport(): boolean {
  if (typeof window === "undefined") return false;
  if (typeof window.matchMedia === "function") return window.matchMedia(MOBILE_HUD_QUERY).matches;
  const w = window.innerWidth;
  const h = window.innerHeight;
  return w <= 768 || (h <= 500 && w > h);
}
