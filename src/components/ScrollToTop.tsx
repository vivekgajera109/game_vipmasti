import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * ✅ ScrollToTop Component
 * Ensures the browser resets scroll position to the top (0,0) every time the path changes.
 */
export default function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}
