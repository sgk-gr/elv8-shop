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

    useEffect(() => {
        if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
            window.history.scrollRestoration = "auto";
        }

        const handlePopState = () => {
            isPopState.current = true;
        };

        window.addEventListener("popstate", handlePopState);
        return () => window.removeEventListener("popstate", handlePopState);
    }, []);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        if (isPopState.current) {
            isPopState.current = false;
            return;
        }

        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        document.documentElement.scrollTop = 0;
        const raf = requestAnimationFrame(() => {
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
            document.documentElement.scrollTop = 0;
        });
        return () => cancelAnimationFrame(raf);
    }, [pathname]);

    return null;
}

export default function ScrollRestoration() {
    return <ScrollRestorationInner />;
}
