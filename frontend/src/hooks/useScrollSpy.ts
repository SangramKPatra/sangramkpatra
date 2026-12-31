import { useEffect, useRef, useState } from "react";

export function useScrollSpy(sections: string[]) {
  const [activeSection, setActiveSection] = useState(sections[0]);
  const refs = sections.map(() => useRef<HTMLDivElement>(null));

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 80; // header offset
    
      let newestIndex = 0;
      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionTop = refs[i].current?.offsetTop ?? 0;
        if (sectionTop <= scrollPosition) {
          newestIndex = i;
          break;
        }
      }
    
      if (activeSection !== sections[newestIndex]) {
        setActiveSection(sections[newestIndex]);
      }
    };
  
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeSection]);
  
  return activeSection;
}
