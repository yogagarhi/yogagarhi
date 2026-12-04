// Trig helpers for decorative SVG ornaments (mandala dots and rays).
// Rounded to 4 decimals so server and browser always produce the same
// attribute values, which lets these ornaments be server-rendered instead of
// being drawn only after a client-side "isMounted" re-render.
const round4 = (n: number) => Math.round(n * 1e4) / 1e4;

export const cosDeg = (deg: number) => round4(Math.cos((deg * Math.PI) / 180));
export const sinDeg = (deg: number) => round4(Math.sin((deg * Math.PI) / 180));
