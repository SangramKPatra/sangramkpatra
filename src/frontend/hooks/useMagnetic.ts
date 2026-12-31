import { useEffect, useRef } from "react";

export function useMagnetic(elementRef: React.RefObject<HTMLDivElement>, options = { sensitivity: 80, smoothing: 0.1 }) {
  const { sensitivity = 80, smoothing = 0.1 } = options;
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const elementPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const updateElementPos = () => {
      if (elementRef.current) {
        const rect = elementRef.current.getBoundingClientRect();
        elementPos.current = {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        };
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      updateElementPos();
    };

    window.addEventListener("mousemove", handleMouseMove);
    updateElementPos();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [elementRef, sensitivity, smoothing]);

  useEffect(() => {
    const id = setInterval(() => {
      if (!elementRef.current) return;
      
      const deltaX = (mousePos.x - elementPos.current.x) * smoothing;
      const deltaY = (mousePos.y - elementPos.current.y) * smoothing;
      
      elementRef.current.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
    }, 16);

    return () => clearInterval(id);
  }, [mousePos, elementPos, sensitivity, smoothing]);

  return { mousePos, elementPos };
}
