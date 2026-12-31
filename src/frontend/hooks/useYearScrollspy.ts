import { useEffect, useRef, useState } from "react";

export function useYearScrollspy(
  years: string[],
  activeYear: string
) {
  const [isYearActive, setIsYearActive] = useState(false);
  const refs = years.map(() => useRef<HTMLButtonElement>(null));

  useEffect(() => {
    if (years.length === 0) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollX;
      let newestIndex = 0;
    
      for (let i = years.length - 1; i >= 0; i--) {
        const buttonPos = refs[i].current?.getBoundingClientRect();
        if (buttonPos && buttonPos.left <= scrollPosition) {
          newestIndex = i;
          break;
        }
      }
    
      if (newestIndex !== years.indexOf(activeYear)) {
        setIsYearActive(true);
      }
    };
  
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeYear]);
  
  return isYearActive;
}
