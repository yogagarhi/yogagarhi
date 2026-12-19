"use client";
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import Header from "./layout/Header"
import dynamic from "next/dynamic"
import { PROMO_OFFER } from "@/constants/offers"

const EarlyBirdPopup = dynamic(() => import("./EarlyBirdPopup"), { ssr: false });
const StickyContactButton = dynamic(() => import("./StickyContactButton"), { ssr: false });


export default function MainLayout({ children, footerSlot }: { children: React.ReactNode; footerSlot?: React.ReactNode }) {
    const pathname = usePathname();
    const [mountEarlyBird, setMountEarlyBird] = useState(false);

    useEffect(() => {
        if (typeof window === 'undefined') return;
        if (sessionStorage.getItem('earlyBirdDismissed') === 'true') return;

        let timer: any = null;
        let idleHandle: any = null;
        let triggered = false;

        const trigger = () => {
            if (triggered) return;
            triggered = true;
            setMountEarlyBird(true);
            cleanup();
        };

        const cleanup = () => {
            if (timer) {
                clearTimeout(timer);
                timer = null;
            }
            if ('cancelIdleCallback' in window && typeof idleHandle === 'number') {
                window.cancelIdleCallback(idleHandle);
                idleHandle = null;
            }
        };

        const media = window.matchMedia('(min-width: 769px)');

        const scheduleDesktop = () => {
            if ('requestIdleCallback' in window) {
                idleHandle = window.requestIdleCallback(trigger, { timeout: 4000 });
            } else {
                timer = setTimeout(trigger, 3500);
            }
        };

        if (media.matches) {
            scheduleDesktop();
        }

        const handleMediaChange = (e: MediaQueryListEvent) => {
            if (e.matches && !triggered) {
                scheduleDesktop();
            } else if (!e.matches && !triggered) {
                cleanup();
            }
        };
        media.addEventListener('change', handleMediaChange);

        return () => {
            cleanup();
            media.removeEventListener('change', handleMediaChange);
        };
    }, []);

    // Strip optional locale prefix (e.g. /de/yoga-anatomy-masterclass -> /yoga-anatomy-masterclass).
    // "en" must be stripped too: the browser shows /yoga-anatomy-masterclass, but the
    // server renders that URL as /en/yoga-anatomy-masterclass (the middleware rewrites
    // the default locale). Without it the server HTML contained the header and footer
    // these landing pages hide, the client render did not, and React threw away the
    // whole server-rendered page on load (hydration error #418).
    const normalizedPathname = pathname?.replace(/^\/(en|id|de|ko|ja|zh|nl|ru|it|es|fr)(\/|$)/, '/') || pathname;

    const hideHeader = [
        "/yoga-anatomy-masterclass",
        "/pre-yttc-prep",
        "/teacher-training-foundation",
        "/yogic-energy"
    ].includes(normalizedPathname);

    const hideFooter = [
        "/yoga-anatomy-masterclass",
        "/pre-yttc-prep",
        "/yogic-energy"
    ].includes(normalizedPathname);

    // Teacher-training course pages (e.g. /200-hour-yoga-teacher-training-in-rishikesh):
    // globals.css raises their small body text on phones.
    const isCoursePage = /^\/\d+-hour-[a-z-]*yoga-teacher-training-in-[a-z]+$/.test(normalizedPathname || "");

    const mainPadding = !hideHeader
        ? ' pt-[140px] min-[375px]:pt-[134px] min-[1200px]:pt-[112px]'
        : '';

    return (
        <div className="min-h-screen flex flex-col">
            {!hideHeader && <Header />}
            <main
                className={`flex-grow${mainPadding}`}
                data-course-page={isCoursePage ? "" : undefined}
            >
                {children}
            </main>
            {!hideFooter && (
                <>
                    {footerSlot}
                    {PROMO_OFFER.enabled && mountEarlyBird && <EarlyBirdPopup />}
                    {!hideHeader && <StickyContactButton />}
                </>
            )}
        </div>
    );
}
