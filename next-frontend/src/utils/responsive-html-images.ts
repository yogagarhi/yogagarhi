import { optimizedLocalSrcSet } from "./cloudinary-loader";

/**
 * Adds srcset / sizes / lazy-loading to plain <img> tags inside hand-written
 * HTML (blog posts), for images that have pre-generated WebP variants.
 * The original `src` is left untouched, so the indexed image URL does not change.
 */
export function withResponsiveImages(html: string, sizes = "(max-width: 768px) 100vw, 768px"): string {
  return html.replace(/<img\b([^>]*?)\/?>/gi, (tag, attrs: string) => {
    if (/\bsrcset=/i.test(attrs)) return tag;
    const src = /\bsrc="([^"]+)"/i.exec(attrs)?.[1];
    const srcSet = src ? optimizedLocalSrcSet(src) : null;
    if (!srcSet) return tag;
    let extra = ` srcset="${srcSet}" sizes="${sizes}"`;
    if (!/\bloading=/i.test(attrs)) extra += ' loading="lazy"';
    if (!/\bdecoding=/i.test(attrs)) extra += ' decoding="async"';
    return `<img${attrs.trimEnd()}${extra} />`;
  });
}
