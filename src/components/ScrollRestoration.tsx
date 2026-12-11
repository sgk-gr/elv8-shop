"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * ScrollRestoration
 *
 * - On initial load / browser refresh (F5): lets the browser's native
 *   `history.scrollRestoration = "auto"` keep the exact scroll position
 *   immediately without flashing the top of the page.
 * - On Back/Forward navigation (`popstate`): lets the browser restore position.
 * - On forward client-side <Link> navigation (e.g. clicking a link in the footer):
 *   instantly scrolls to the top (0, 0) of the new page.
 */
function ScrollRestorationInner() {
    const pathname = usePathname();
    const isFirstRender = useRef(true);
    const isPopState = useRef(false);
    const currentPathRef = useRef(pathname);
    const isNavigatingRef = useRef(false);

    useEffect(() => {
        if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
            window.history.scrollRestoration = "auto";
        }

        const handleScroll = () => {
            if (isNavigatingRef.current) return;
            // Ignore accidental 0 during route transitions if we already had a scroll position
            if (window.scrollY > 0) {
                sessionStorage.setItem(`elv8_scroll_${currentPathRef.current}`, String(Math.round(window.scrollY)));
            }
        };

        const handlePopState = () => {
            isPopState.current = true;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("popstate", handlePopState);
        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("popstate", handlePopState);
        };
    }, []);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            currentPathRef.current = pathname;
            return;
        }

        currentPathRef.current = pathname;
        const shouldRestoreBack =
            isPopState.current || sessionStorage.getItem("elv8_restore_back") === "1";

        isPopState.current = false;
        sessionStorage.removeItem("elv8_restore_back");

        if (shouldRestoreBack) {
            const raw = sessionStorage.getItem(`elv8_scroll_${pathname}`);
            const savedY = raw ? parseInt(raw, 10) : 0;
            if (savedY > 0) {
                isNavigatingRef.current = true;
                const restore = () => {
                    window.scrollTo({ top: savedY, left: 0, behavior: "instant" });
                    document.documentElement.scrollTop = savedY;
                };
                restore();
                const raf = requestAnimationFrame(restore);
                const t1 = setTimeout(restore, 60);
                const t2 = setTimeout(() => {
                    restore();
                    isNavigatingRef.current = false;
                }, 180);
                return () => {
                    cancelAnimationFrame(raf);
                    clearTimeout(t1);
                    clearTimeout(t2);
                    isNavigatingRef.current = false;
                };
            }
            return;
        }

        isNavigatingRef.current = true;
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        document.documentElement.scrollTop = 0;
        const raf = requestAnimationFrame(() => {
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
            document.documentElement.scrollTop = 0;
            isNavigatingRef.current = false;
        });
        return () => {
            cancelAnimationFrame(raf);
            isNavigatingRef.current = false;
        };
    }, [pathname]);

    return null;
}

export default function ScrollRestoration() {
    return <ScrollRestorationInner />;
}
