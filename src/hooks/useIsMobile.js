import { useEffect, useState } from "react";

const MOBILE_MAX_WIDTH = 700;

/**
 * @returns {boolean}
 */
export const useIsMobile = (breakpoint = MOBILE_MAX_WIDTH) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < breakpoint);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [breakpoint]);

  return isMobile;
};
