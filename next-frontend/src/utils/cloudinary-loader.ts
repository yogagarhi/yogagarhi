const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'dngsqdwbb';

interface ImageLoaderProps {
  src: string;
  width: number;
  quality?: number;
}

/**
 * Custom Cloudinary Image Loader for Next.js
 * Generates URLs in format: https://res.cloudinary.com/dngsqdwbb/image/upload/f_auto,q_auto,c_limit,w_{width}/<public_id>
 */
export default function cloudinaryLoader({ src, width, quality }: ImageLoaderProps): string {
  if (!src) return '';
  const q = quality || 75;

  // 1. Optimize Unsplash responsive width & WebP format, pass through other non-Cloudinary external URLs
  if (src.startsWith('http://') || src.startsWith('https://')) {
    if (src.includes('images.unsplash.com')) {
      // Photos mirrored into /public/images/stock are served from our own resized variants.
      const stockId = /\/(photo-[a-z0-9-]+)/i.exec(src)?.[1];
      const stockUrl = stockId && LOCAL_STOCK.has(stockId) ? optimizedLocalUrl(`/images/stock/${stockId}.jpg`, width) : null;
      if (stockUrl) return stockUrl;
      try {
        const u = new URL(src);
        // Unsplash serves these photos very large above ~1200px; none is authored wider.
        u.searchParams.set('w', String(Math.min(width, 1200)));
        u.searchParams.set('q', String(Math.min(q, 60)));
        u.searchParams.set('fm', 'webp');
        u.searchParams.set('auto', 'format');
        return u.toString();
      } catch {
        return src;
      }
    }
    if (!src.includes('res.cloudinary.com')) {
      return src;
    }

    // 2. Cloudinary URL: strip existing transformations/version, preserve folders & filename
    const uploadMarker = '/image/upload/';
    const uploadIndex = src.indexOf(uploadMarker);
    if (uploadIndex !== -1) {
      const pathAfterUpload = src.substring(uploadIndex + uploadMarker.length);
      const segments = pathAfterUpload.split('/');

      // Helper to identify transformation segments (e.g. f_auto,q_auto, w_640, c_limit) or version numbers (e.g. v12345)
      const isTransformationOrVersion = (seg: string): boolean => {
        if (/^v\d+$/.test(seg)) return true;
        const parts = seg.split(',');
        return parts.length > 0 && parts.every(part => /^[a-z]{1,3}_/i.test(part));
      };

      while (segments.length > 0 && isTransformationOrVersion(segments[0])) {
        segments.shift();
      }

      const cleanPublicId = segments.join('/');
      return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_${q},c_limit,w_${width}/${cleanPublicId}`;
    }
  }

  // 3. Direct Cloudinary path (e.g. yogagarhi/public/...)
  const cleanPath = src.replace(/^\/+/, '');
  if (cleanPath.startsWith('yogagarhi/')) {
    return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_${q},c_limit,w_${width}/${cleanPath}`;
  }

  // 4. Local files with pre-generated WebP variants (scripts/optimize-local-images.cjs)
  const local = src.startsWith('/') ? src : `/${src}`;
  const optimized = optimizedLocalUrl(local, width);
  if (optimized) return optimized;

  // 5. Local fallback: unmapped files served from /public
  return local;
}

// Unsplash photos with a local copy in public/images/stock/<id>.jpg.
const LOCAL_STOCK = new Set(['photo-1506126613408-eca07ce68773', 'photo-1512100356356-de1b84283e18']);

// Keep in sync with DIRS / FILES / WIDTHS / EXTRA_WIDTHS in scripts/optimize-local-images.cjs.
const OPTIMIZED_WIDTHS = [480, 828, 1200];
// Extra small variants for images that are also shown at icon size.
const EXTRA_WIDTHS: Record<string, number[]> = { '/yogagarhi-logo-hd-preview.png': [192] };
const widthsFor = (src: string): number[] => [...(EXTRA_WIDTHS[src] ?? []), ...OPTIMIZED_WIDTHS];
const OPTIMIZED_LOCAL =
  /^\/(?:images\/(?:blogs|sound-healing|teachers|stock)\/[^/?#]+|sachin-anatomy-projection\.jpg|sachin-ji-instructor\.jpg|quiz-trikonasana-[ab]\.jpg|yogagarhi-logo-hd-preview\.png|yogagarhi-bali-yoga-students-balinese-dance\.jpg)$/i;

/** Resized WebP variant for a /public image, or null when it has none. */
export function optimizedLocalUrl(src: string, width: number): string | null {
  if (!OPTIMIZED_LOCAL.test(src) || !/\.(?:png|jpe?g|webp)$/i.test(src)) return null;
  const widths = widthsFor(src);
  const w = widths.find((v) => v >= width) ?? widths[widths.length - 1];
  return `/_opt${src}.${w}.webp`;
}

/** srcset covering every variant, for plain <img> tags outside next/image. */
export function optimizedLocalSrcSet(src: string): string | null {
  if (!optimizedLocalUrl(src, 1)) return null;
  return widthsFor(src).map((w) => `/_opt${src}.${w}.webp ${w}w`).join(', ');
}
