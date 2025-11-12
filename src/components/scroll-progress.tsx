"use client";

import { useEffect, useState } from "react";

export const ScrollProgress: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hasScrollbar, setHasScrollbar] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollTop = window.scrollY;
          const docHeight =
            document.documentElement.scrollHeight - window.innerHeight;
          
          // Check if page has scrollable content
          const pageHasScrollbar = document.documentElement.scrollHeight > window.innerHeight;
          setHasScrollbar(pageHasScrollbar);
          
          if (pageHasScrollbar) {
            const progress = Math.min(scrollTop / docHeight, 1);
            setScrollProgress(progress);
          }
          
          ticking = false;
        });
        ticking = true;
      }
    };

    // Initial check for scrollbar
    const checkScrollbar = () => {
      const pageHasScrollbar = document.documentElement.scrollHeight > window.innerHeight;
      setHasScrollbar(pageHasScrollbar);
    };

    // Check on mount and resize
    checkScrollbar();
    window.addEventListener("resize", checkScrollbar);
    window.addEventListener("scroll", handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", checkScrollbar);
    };
  });

  return (
    <>
      {hasScrollbar && (
        <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-900 to-sky-900 z-50">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 to-sky-400"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>
      )}
    </>
  );
};
