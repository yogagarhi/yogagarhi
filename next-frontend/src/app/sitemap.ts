import { MetadataRoute } from 'next'
import { SUPPORTED_LOCALES, isLocaleReviewed, TRANSLATED_PAGES } from '@/config/i18nConfig'
import { LOCATION_LIVE } from '@/config/locationConfig'
import { getReviewedHreflang } from '@/utils/seoQualityGate'
import { SOUND_HEALING_RISHIKESH_READY, KUNDALINI_RISHIKESH_READY, PRENATAL_RISHIKESH_READY } from '@/config/specialtyCoursesConfig'
import { DHARAMSHALA_200_READY, DHARAMSHALA_100_READY, DHARAMSHALA_300_READY } from '@/config/dharamshalaConfig'

// lastModified values are real content dates (not build time). When you edit or
// publish a page, update its date here so search engines and IndexNow pick it up.
export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrls: MetadataRoute.Sitemap = [
        {
            url: 'https://www.yogagarhi.com',
            lastModified: new Date('2026-12-11'),
            changeFrequency: 'weekly',
            priority: 1,
            images: ['https://res.cloudinary.com/dngsqdwbb/image/upload/f_auto,q_auto/yogagarhi/assets/hero-yoga-bali-new.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/about-school',
            lastModified: new Date('2026-12-07'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: 'https://www.yogagarhi.com/teachers',
            lastModified: new Date('2026-12-11'),
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: 'https://www.yogagarhi.com/testimonials',
            lastModified: new Date('2026-12-07'),
            changeFrequency: 'weekly',
            priority: 0.7,
        },
        {
            url: 'https://www.yogagarhi.com/100-hour-yoga-teacher-training-in-bali',
            lastModified: new Date('2026-12-11'),
            changeFrequency: 'weekly',
            priority: 0.9,
            images: ['https://res.cloudinary.com/dngsqdwbb/image/upload/f_auto,q_auto/yogagarhi/assets/course-100-hour.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/200-hour-yoga-teacher-training-in-bali',
            lastModified: new Date('2026-12-05'),
            changeFrequency: 'weekly',
            priority: 1,
            images: ['https://res.cloudinary.com/dngsqdwbb/image/upload/f_auto,q_auto/yogagarhi/assets/course-200-hour.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/300-hour-yoga-teacher-training-in-bali',
            lastModified: new Date('2026-12-11'),
            changeFrequency: 'weekly',
            priority: 0.9,
            images: ['https://res.cloudinary.com/dngsqdwbb/image/upload/f_auto,q_auto/yogagarhi/assets/course-300-hour.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/gallery',
            lastModified: new Date('2026-12-07'),
            changeFrequency: 'weekly',
            priority: 0.6,
        },
        {
            url: 'https://www.yogagarhi.com/blogs',
            lastModified: new Date('2026-12-17'),
            changeFrequency: 'weekly',
            priority: 0.7,
        },
        {
            url: 'https://www.yogagarhi.com/blogs/bali-vs-thailand-yoga',
            lastModified: new Date('2026-12-23'),
            changeFrequency: 'weekly',
            priority: 0.8,
            images: ['https://www.yogagarhi.com/images/blogs/bali-vs-thailand-yoga-balinese-temple-steps.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/blogs/how-much-do-yoga-teachers-make',
            lastModified: new Date('2026-12-17'),
            changeFrequency: 'weekly',
            priority: 0.8,
            images: ['https://www.yogagarhi.com/images/blogs/how-much-do-yoga-teachers-make-banner.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/blogs/couples-retreat-bali',
            lastModified: new Date('2026-12-07'),
            changeFrequency: 'weekly',
            priority: 0.8,
            images: ['https://www.yogagarhi.com/images/blogs/couples-retreat-bali-banner.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/blogs/womens-retreat-bali',
            lastModified: new Date('2026-12-06'),
            changeFrequency: 'weekly',
            priority: 0.8,
            images: ['https://www.yogagarhi.com/images/blogs/womens-retreat-bali-banner.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/blogs/best-time-to-visit-rishikesh',
            lastModified: new Date('2026-12-06'),
            changeFrequency: 'weekly',
            priority: 0.8,
            images: ['https://www.yogagarhi.com/images/blogs/best-time-to-visit-rishikesh-banner.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/blogs/meditation-retreat-bali',
            lastModified: new Date('2026-12-06'),
            changeFrequency: 'weekly',
            priority: 0.8,
            images: ['https://www.yogagarhi.com/images/blogs/meditation-retreat-bali-banner.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/blogs/bali-yoga-retreat-cost',
            lastModified: new Date('2026-12-06'),
            changeFrequency: 'weekly',
            priority: 0.8,
            images: ['https://www.yogagarhi.com/images/blogs/bali-yoga-retreat-cost-banner.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/blogs/bali-vs-rishikesh-yoga-teacher-training',
            lastModified: new Date('2026-12-23'),
            changeFrequency: 'weekly',
            priority: 0.8,
            images: ['https://www.yogagarhi.com/images/blogs/bali-vs-rishikesh-yoga-teacher-training-banner.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/blogs/200-vs-300-hour-yoga-teacher-training',
            lastModified: new Date('2026-12-17'),
            changeFrequency: 'weekly',
            priority: 0.8,
            images: ['https://www.yogagarhi.com/images/blogs/200-vs-300-hour-yoga-teacher-training-banner.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/blogs/yoga-in-ubud',
            lastModified: new Date('2026-12-05'),
            changeFrequency: 'weekly',
            priority: 0.8,
            images: ['https://www.yogagarhi.com/images/blogs/yoga-in-ubud-banner.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/blogs/yoga-retreats-for-beginners',
            lastModified: new Date('2026-12-06'),
            changeFrequency: 'weekly',
            priority: 0.8,
            images: ['https://www.yogagarhi.com/images/blogs/yoga-retreats-for-beginners-banner.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/blogs/yoga-teacher-training-in-india',
            lastModified: new Date('2026-12-06'),
            changeFrequency: 'weekly',
            priority: 0.8,
            images: ['https://www.yogagarhi.com/images/blogs/yoga-teacher-training-in-india-banner.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/blogs/bali-weather-by-month',
            lastModified: new Date('2026-12-23'),
            changeFrequency: 'weekly',
            priority: 0.8,
            images: ['https://www.yogagarhi.com/images/blogs/bali-weather-by-month-banner.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/blogs/yoga-teacher-training-retreat-abroad',
            lastModified: new Date('2026-12-23'),
            changeFrequency: 'weekly',
            priority: 0.8,
            images: ['https://res.cloudinary.com/dngsqdwbb/image/upload/f_auto,q_auto,c_limit,w_1200/yogagarhi/assets/hero-yoga-bali-new.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/blogs/yoga-teacher-training-schedule',
            lastModified: new Date('2026-12-23'),
            changeFrequency: 'weekly',
            priority: 0.8,
            images: ['https://www.yogagarhi.com/images/blogs/yoga-teacher-training-schedule-poster.png']
        },
        {
            url: 'https://www.yogagarhi.com/blogs/what-is-ryt-200',
            lastModified: new Date('2026-12-23'),
            changeFrequency: 'weekly',
            priority: 0.8,
            images: ['https://www.yogagarhi.com/images/blogs/what-is-ryt-200-poster.png']
        },
        {
            url: 'https://www.yogagarhi.com/blogs/yoga-teacher-training-cost-bali',
            lastModified: new Date('2026-12-23'),
            changeFrequency: 'weekly',
            priority: 0.8,
            images: ['https://www.yogagarhi.com/images/blogs/yoga-teacher-training-cost-bali-poster.png']
        },
        {
            url: 'https://www.yogagarhi.com/blogs/how-to-become-a-yoga-instructor',
            lastModified: new Date('2026-12-23'),
            changeFrequency: 'weekly',
            priority: 0.8,
            images: ['https://www.yogagarhi.com/images/blogs/how-to-become-a-yoga-instructor-poster.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/blogs/yoga-instructor-certification-bali',
            lastModified: new Date('2026-12-23'),
            changeFrequency: 'weekly',
            priority: 0.8,
            images: ['https://www.yogagarhi.com/images/blogs/yoga-instructor-certification-bali-poster.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/blogs/benefits-yttc-bali',
            lastModified: new Date('2026-12-17'),
            changeFrequency: 'monthly',
            priority: 0.8,
            images: ['https://www.yogagarhi.com/images/blogs/benefits-yttc-bali-banner.jpg']
        },
        {
            url: 'https://www.yogagarhi.com/blogs/what-to-expect-200hr',
            lastModified: new Date('2026-09-06'),
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: 'https://www.yogagarhi.com/blogs/himalayan-roots-yoga',
            lastModified: new Date('2026-09-06'),
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: 'https://www.yogagarhi.com/contact-us',
            lastModified: new Date('2026-12-07'),
            changeFrequency: 'yearly',
            priority: 0.5,
        },
        {
            url: 'https://www.yogagarhi.com/teacher-training-foundation',
            lastModified: new Date('2026-12-07'),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: 'https://www.yogagarhi.com/yoga-anatomy-masterclass',
            lastModified: new Date('2026-12-07'),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: 'https://www.yogagarhi.com/privacy-policy',
            lastModified: new Date('2026-12-07'),
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: 'https://www.yogagarhi.com/terms-and-conditions',
            lastModified: new Date('2026-10-24'),
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: 'https://www.yogagarhi.com/refund-policy',
            lastModified: new Date('2026-12-11'),
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: 'https://www.yogagarhi.com/100-hour-yoga-teacher-training-in-rishikesh',
            lastModified: new Date('2026-12-11'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: 'https://www.yogagarhi.com/200-hour-yoga-teacher-training-in-rishikesh',
            lastModified: new Date('2026-12-06'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: 'https://www.yogagarhi.com/300-hour-yoga-teacher-training-in-rishikesh',
            lastModified: new Date('2026-12-11'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: 'https://www.yogagarhi.com/100-hour-yoga-teacher-training-in-varkala',
            lastModified: new Date('2026-12-11'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: 'https://www.yogagarhi.com/200-hour-yoga-teacher-training-in-varkala',
            lastModified: new Date('2026-12-04'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: 'https://www.yogagarhi.com/300-hour-yoga-teacher-training-in-varkala',
            lastModified: new Date('2026-12-11'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: 'https://www.yogagarhi.com/sunday-schedule',
            lastModified: new Date('2026-12-07'),
            changeFrequency: 'weekly',
            priority: 0.7,
        },
        {
            url: 'https://www.yogagarhi.com/retreat',
            lastModified: new Date('2026-12-07'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: 'https://www.yogagarhi.com/retreat/bali',
            lastModified: new Date('2026-12-06'),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: 'https://www.yogagarhi.com/retreat/bali/3-days',
            lastModified: new Date('2026-12-06'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: 'https://www.yogagarhi.com/retreat/bali/7-days',
            lastModified: new Date('2026-12-06'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: 'https://www.yogagarhi.com/retreat/bali/14-days',
            lastModified: new Date('2026-12-06'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: 'https://www.yogagarhi.com/retreat/rishikesh',
            lastModified: new Date('2026-12-06'),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: 'https://www.yogagarhi.com/retreat/rishikesh/3-days',
            lastModified: new Date('2026-12-04'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: 'https://www.yogagarhi.com/retreat/rishikesh/7-days',
            lastModified: new Date('2026-12-04'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: 'https://www.yogagarhi.com/retreat/rishikesh/14-days',
            lastModified: new Date('2026-12-04'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: 'https://www.yogagarhi.com/retreat/varkala',
            lastModified: new Date('2026-12-06'),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: 'https://www.yogagarhi.com/retreat/varkala/3-days',
            lastModified: new Date('2026-12-04'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: 'https://www.yogagarhi.com/retreat/varkala/7-days',
            lastModified: new Date('2026-12-04'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: 'https://www.yogagarhi.com/retreat/varkala/14-days',
            lastModified: new Date('2026-12-04'),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        ...(SOUND_HEALING_RISHIKESH_READY ? [{
            url: 'https://www.yogagarhi.com/sound-healing-course-in-rishikesh',
            lastModified: new Date('2026-12-02'),
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        }] : []),
        ...(KUNDALINI_RISHIKESH_READY ? [{
            url: 'https://www.yogagarhi.com/200-hour-kundalini-yoga-teacher-training-in-rishikesh',
            lastModified: new Date('2026-11-28'),
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        }] : []),
        ...(PRENATAL_RISHIKESH_READY ? [{
            url: 'https://www.yogagarhi.com/85-hour-prenatal-yoga-teacher-training-in-rishikesh',
            lastModified: new Date('2026-12-11'),
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        }] : []),
        ...(DHARAMSHALA_100_READY ? [{
            url: 'https://www.yogagarhi.com/100-hour-yoga-teacher-training-in-dharamshala',
            lastModified: new Date('2026-12-11'),
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        }] : []),
        ...(DHARAMSHALA_200_READY ? [{
            url: 'https://www.yogagarhi.com/200-hour-yoga-teacher-training-in-dharamshala',
            lastModified: new Date('2026-11-28'),
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        }] : []),
        ...(DHARAMSHALA_300_READY ? [{
            url: 'https://www.yogagarhi.com/300-hour-yoga-teacher-training-in-dharamshala',
            lastModified: new Date('2026-12-11'),
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        }] : []),
    ];

    // Dynamic inclusion of reviewed non-English locales
    // Only locales with reviewed: true are eligible for sitemap inclusion
    const reviewedNonEnLocales = SUPPORTED_LOCALES.filter(
        (loc) => loc !== 'en' && isLocaleReviewed(loc)
    );

    const localizedUrls: MetadataRoute.Sitemap = [];
    // Real lastmod for localized pages: the later of the English page's date and
    // the last time the locale message files changed. Never build time, so the
    // daily IndexNow cron only resubmits pages that actually changed.
    // Update LOCALE_MESSAGES_LASTMOD when translations in src/messages/<loc>.json change.
    const LOCALE_MESSAGES_LASTMOD = new Date('2026-12-11');
    const baseLastModMap = new Map<string, Date>();
    for (const item of baseUrls) {
        if (item.lastModified) baseLastModMap.set(item.url, new Date(item.lastModified));
    }
    const baseAlternatesMap = new Map<string, Record<string, string>>();

    for (const [pagePath] of Object.entries(TRANSLATED_PAGES)) {
        const normalized = pagePath === '/' ? '' : pagePath;
        const langs = getReviewedHreflang(normalized);
        if (langs) {
            baseAlternatesMap.set(`https://www.yogagarhi.com${normalized}`, langs);
        }
    }

    for (const loc of reviewedNonEnLocales) {
        for (const [pagePath] of Object.entries(TRANSLATED_PAGES)) {
            const normalized = pagePath === '/' ? '' : pagePath;
            const languages = getReviewedHreflang(normalized);
            localizedUrls.push({
                url: `https://www.yogagarhi.com/${loc}${normalized}`,
                lastModified: (() => {
                    const pageDate = baseLastModMap.get(`https://www.yogagarhi.com${normalized}`);
                    return pageDate && pageDate > LOCALE_MESSAGES_LASTMOD ? pageDate : LOCALE_MESSAGES_LASTMOD;
                })(),
                changeFrequency: 'weekly',
                priority: pagePath === '/' || pagePath === '/200-hour-yoga-teacher-training-in-bali' ? 0.9 : 0.7,
                ...(languages ? { alternates: { languages } } : {}),
            });
        }
    }

    const NOINDEX_EXCLUDED_PATHS = ['/thank-you', '/pre-yttc-prep', '/yogic-energy', '/payment', '/apply-now'];

    const baseWithAlternates = baseUrls.map((item) => {
        const languages = baseAlternatesMap.get(item.url);
        return languages ? { ...item, alternates: { languages } } : item;
    });

    const allUrls = [...baseWithAlternates, ...localizedUrls].filter((item) => {
        if (!LOCATION_LIVE.rishikesh && item.url.includes('rishikesh')) return false;
        if (!LOCATION_LIVE.varkala && item.url.includes('varkala')) return false;
        if (NOINDEX_EXCLUDED_PATHS.some((p) => item.url.endsWith(p) || item.url.includes(`${p}/`))) return false;
        return true;
    });

    return allUrls;
}

