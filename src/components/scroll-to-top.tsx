import { useEffect } from "react";
import { useLocation } from "wouter";

/**
 * Scrolls to top whenever the route changes.
 */
export function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [location]);

  return null;
}
